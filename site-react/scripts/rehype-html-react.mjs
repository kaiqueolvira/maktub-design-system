// Deixa as páginas MDX escreverem HTML comum (como no site em Astro) e traduz pro React na hora de compilar:
// class → className, for → htmlFor, style="a:b" → style={{a:"b"}}, onclick="..." → onClick, checked → defaultChecked etc.
// Roda como plugin rehype: os elementos JSX das páginas ainda são nós mdxJsx*Element, antes de virar código.

const RENAME = {
  class: "className", for: "htmlFor", tabindex: "tabIndex", readonly: "readOnly", maxlength: "maxLength",
  minlength: "minLength", colspan: "colSpan", rowspan: "rowSpan", autocomplete: "autoComplete", autofocus: "autoFocus",
  spellcheck: "spellCheck", contenteditable: "contentEditable", enterkeyhint: "enterKeyHint", inputmode: "inputMode",
  crossorigin: "crossOrigin", srcset: "srcSet", allowfullscreen: "allowFullScreen", novalidate: "noValidate",
  datetime: "dateTime", popovertarget: "popoverTarget", popovertargetaction: "popoverTargetAction",
  viewbox: "viewBox", "xlink:href": "xlinkHref", "xml:space": "xmlSpace",
};
const FORM = new Set(["input", "textarea", "select"]);
const camel = (s) => s.replace(/[-:]([a-z])/g, (_, c) => c.toUpperCase());
const lit = (value) => ({ type: "Literal", value, raw: JSON.stringify(value) });
const id = (name) => ({ type: "Identifier", name });

// "a: b; --x: url(c;d)" → [["a","b"],["--x","url(c;d)"]] (respeita parênteses e aspas)
function decls(css) {
  const out = []; let cur = "", depth = 0, q = null;
  for (const ch of css) {
    if (q) { if (ch === q) q = null; cur += ch; continue; }
    if (ch === '"' || ch === "'") { q = ch; cur += ch; continue; }
    if (ch === "(") depth++; else if (ch === ")") depth--;
    if (ch === ";" && depth === 0) { out.push(cur); cur = ""; } else cur += ch;
  }
  out.push(cur);
  return out.map((d) => { const i = d.indexOf(":"); return i < 0 ? null : [d.slice(0, i).trim(), d.slice(i + 1).trim()]; }).filter((d) => d && d[0]);
}
const styleObject = (css) => ({
  type: "ObjectExpression",
  properties: decls(css).map(([k, v]) => ({
    type: "Property", kind: "init", method: false, shorthand: false, computed: false,
    key: lit(k.startsWith("--") ? k : camel(k.replace(/^-ms-/, "ms-"))), value: lit(v),
  })),
});
// onclick="código" → onClick={(e) => Function("event", código).call(e.currentTarget, e)}
const handler = (code) => ({
  type: "ArrowFunctionExpression", params: [id("e")], expression: true, async: false, generator: false,
  body: {
    type: "CallExpression", optional: false,
    callee: { type: "MemberExpression", computed: false, optional: false, property: id("call"),
      object: { type: "CallExpression", optional: false, callee: id("Function"), arguments: [lit("event"), lit(code)] } },
    arguments: [{ type: "MemberExpression", computed: false, optional: false, object: id("e"), property: id("currentTarget") }, id("e")],
  },
});
const expr = (estree, value) => ({
  type: "mdxJsxAttributeValueExpression", value,
  data: { estree: { type: "Program", sourceType: "module", comments: [], body: [{ type: "ExpressionStatement", expression: estree }] } },
});

const cssCall = (e) => ({ type: "CallExpression", optional: false, callee: id("_mkCss"), arguments: [e] });

function fix(node) {
  const tag = node.name;
  if (!tag || !/^[a-z]/.test(tag)) return; // só elementos HTML, não componentes
  if (tag === "script") node.name = "MkScript"; // um <script> desenhado pelo React não roda: o MkScript roda o código
  if (tag === "textarea" && node.children?.length) {
    const txt = node.children.map((c) => c.value ?? "").join("");
    node.children = [];
    node.attributes.push({ type: "mdxJsxAttribute", name: "defaultValue", value: txt });
  }
  // <select> com <option selected>: no React vira defaultValue no select (o pai é visto antes dos filhos)
  if (tag === "select") {
    const opt = (node.children || []).find((c) => c.name === "option" && (c.attributes || []).some((x) => x.name === "selected"));
    if (opt) node.attributes.push({ type: "mdxJsxAttribute", name: "defaultValue", value: (opt.attributes.find((x) => x.name === "value") || {}).value ?? "" });
  }
  node.attributes = (node.attributes || []).filter((a) => !(tag === "option" && a.name === "selected"));
  for (const a of node.attributes) {
    if (a.type !== "mdxJsxAttribute") continue;
    const n = a.name, str = typeof a.value === "string" ? a.value : null;
    if (n === "style" && str != null) { a.value = expr(styleObject(str), JSON.stringify(str)); continue; }
    if (n === "style" && a.value && a.value.data?.estree) { const st = a.value.data.estree.body[0]; if (st.expression.type !== "ObjectExpression") st.expression = cssCall(st.expression); continue; }
    if (/^on[a-z]+$/.test(n) && str != null) { a.name = "on" + n[2].toUpperCase() + n.slice(3); a.value = expr(handler(str), str); continue; }
    if (FORM.has(tag) && n === "checked") { a.name = "defaultChecked"; continue; }
    if (FORM.has(tag) && n === "value") { a.name = "defaultValue"; continue; }
    if (RENAME[n]) { a.name = RENAME[n]; continue; }
    if (/[-:]/.test(n) && !n.startsWith("data-") && !n.startsWith("aria-")) a.name = camel(n);
  }
}

// JSX escrito dentro de { ... } (map, export) já chega como estree: mesmas trocas
const jname = (o) => (o.name.type === "JSXIdentifier" ? o.name.name : o.name.type === "JSXNamespacedName" ? o.name.namespace.name + ":" + o.name.name.name : null);
function fixJsx(el) {
  const o = el.openingElement, tag = o.name.type === "JSXIdentifier" ? o.name.name : null;
  if (!tag || !/^[a-z]/.test(tag)) return;
  if (tag === "script") { o.name.name = "MkScript"; if (el.closingElement) el.closingElement.name.name = "MkScript"; }
  for (const a of o.attributes) {
    if (a.type !== "JSXAttribute") continue;
    const n = jname(a); if (!n) continue;
    const v = a.value;
    const setName = (x) => { a.name = { type: "JSXIdentifier", name: x }; };
    if (n === "style") {
      if (v && v.type === "Literal") a.value = { type: "JSXExpressionContainer", expression: styleObject(String(v.value)) };
      else if (v && v.type === "JSXExpressionContainer" && v.expression.type !== "ObjectExpression") v.expression = cssCall(v.expression);
      continue;
    }
    if (/^on[a-z]+$/.test(n) && v && v.type === "Literal") { setName("on" + n[2].toUpperCase() + n.slice(3)); a.value = { type: "JSXExpressionContainer", expression: handler(String(v.value)) }; continue; }
    if (FORM.has(tag) && n === "checked") { setName("defaultChecked"); continue; }
    if (FORM.has(tag) && n === "value") { setName("defaultValue"); continue; }
    if (RENAME[n]) { setName(RENAME[n]); continue; }
    if (/[-:]/.test(n) && !n.startsWith("data-") && !n.startsWith("aria-")) setName(camel(n));
  }
}
function walkEstree(node) {
  if (!node || typeof node !== "object") return;
  if (Array.isArray(node)) { node.forEach(walkEstree); return; }
  if (node.type === "JSXElement") fixJsx(node);
  for (const k in node) if (k !== "loc" && k !== "range" && k !== "position" && node[k] && typeof node[k] === "object") walkEstree(node[k]);
}

const IMPORT = {
  type: "mdxjsEsm", value: 'import { css as _mkCss } from "/src/lib/css.js";',
  data: { estree: { type: "Program", sourceType: "module", comments: [], body: [{
    type: "ImportDeclaration", importKind: "value", attributes: [],
    specifiers: [{ type: "ImportSpecifier", imported: id("css"), local: id("_mkCss") }],
    source: lit("/src/lib/css.js"),
  }] } },
};

export default function rehypeHtmlToReact() {
  const walk = (n) => {
    if (n.type === "mdxJsxFlowElement" || n.type === "mdxJsxTextElement") {
      fix(n);
      for (const a of n.attributes || []) if (a.value?.data?.estree) walkEstree(a.value.data.estree);
    }
    if ((n.type === "mdxFlowExpression" || n.type === "mdxTextExpression" || n.type === "mdxjsEsm") && n.data?.estree) walkEstree(n.data.estree);
    if (n.children) n.children.forEach(walk);
  };
  return (tree) => { walk(tree); tree.children.unshift(IMPORT); };
}
