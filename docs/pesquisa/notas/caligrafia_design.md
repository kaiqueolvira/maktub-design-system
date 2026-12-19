# Caligrafia árabe como "design system" histórico — paralelos com o Maktub

Notas de pesquisa (fatos com fonte; analogias marcadas como sugestões em "Inferences").

## 1. Ibn Muqla e al-khaṭṭ al-mansūb (escrita proporcionada): ponto, alif, círculo, seis escritas

### Takeaway
A tradição atribui a Ibn Muqla (m. 940) um sistema em que toda letra é derivada de três medidas: o ponto (nuqṭa) feito pelo cálamo, a altura do alif contada em pontos, e um círculo cujo diâmetro é o alif. A atribuição pessoal é debatida, e as fontes medievais nunca concordaram sobre quantos pontos tem o alif (de 5 a 10, conforme a escrita e o autor).

### Cited Findings
- As escritas proporcionais usam um ponto rômbico (losango) como unidade: é a forma que surge quando o calígrafo pressiona o cálamo no papel num único movimento para baixo — [Met Museum, "Proportional scripts" (resumo do buscador; a página deu erro 429 ao abrir)](https://www.metmuseum.org/learn/educators/curriculum-resources/art-of-the-islamic-world/unit-two/proportional-scripts)
- O sistema liga o desenho das letras a três medidas: o tamanho da nuqṭa, a altura do alif e o círculo com diâmetro igual à altura do alif — [Yaghan 2020, PLoS ONE](https://pmc.ncbi.nlm.nih.gov/articles/PMC7255603/)
- O lado do quadrado (ponto) é igual à largura da ponta do cálamo; Ibn Muqla e os primeiros autores descrevem duas formas de ponto, círculo e quadrado, e o quadrado era a referência principal — [Yaghan 2020](https://pmc.ncbi.nlm.nih.gov/articles/PMC7255603/)
- Na teoria atribuída a Ibn Muqla, as demais letras derivam do alif e do círculo: metade, um terço e um sexto do alif dão as partes retas; metade e um quarto do círculo dão as curvas — [Yaghan 2020](https://pmc.ncbi.nlm.nih.gov/articles/PMC7255603/)
- Contagem de pontos do alif nas fontes medievais (não há consenso):
  - al-Qalqashandī (m. 1418), citando os Ikhwān al-Ṣafāʾ: 8 pontos, largura = 1/8 da altura; citando al-ʾĀthārī: 7; e registra outros que dão 6, 7 e 8.
  - al-Hītī (m. 1486): 9 pontos para muḥaqqaq e thuluth, 7 para tawqīʿ, 5 para riqāʿ.
  - al-Rāwandī (séc. XIII): 10.
  - Ibn al-Ṣāʾigh (m. 1441): o alif do muḥaqqaq tem um ponto a mais que o do thuluth.
  - Faixa histórica: cerca de 5 a 10 pontos — [Yaghan 2020](https://pmc.ncbi.nlm.nih.gov/articles/PMC7255603/)
- O Met cita 8 pontos rômbicos empilhados como a altura do alif e o diâmetro do círculo (em uma das descrições) — [Met Museum (resumo do buscador)](https://www.metmuseum.org/learn/educators/curriculum-resources/art-of-the-islamic-world/unit-two/proportional-scripts)
- Ibn Muqla foi vizir de três califas abássidas. Escritores posteriores o creditaram como fundador do sistema proporcional, mas Sheila Blair e Alain George duvidam dessa atribuição; George sugere que o sistema é anterior a ele — [Yaghan 2020](https://pmc.ncbi.nlm.nih.gov/articles/PMC7255603/)
- Ibn Muqla, citado por al-Qalqashandī: o alif é uma linha vertical que deve ser reta; o teste de correção é escrever três ou quatro alifs lado a lado e verificar que os espaços entre eles são iguais — [Yaghan 2020](https://pmc.ncbi.nlm.nih.gov/articles/PMC7255603/)
- Os Ikhwān al-Ṣafāʾ distinguem proporções que seguem a geometria e "razões virtuosas" da prática comum, que segue o hábito e o gosto pessoal — [Yaghan 2020](https://pmc.ncbi.nlm.nih.gov/articles/PMC7255603/)
- Ibn Muqla recebe o crédito pelas "Seis Penas", chamadas "as escritas proporcionadas" (al-khaṭṭ al-mansūb) ou "as seis escritas" (al-aqlām al-sitta) — [Met Museum (resumo do buscador)](https://www.metmuseum.org/learn/educators/curriculum-resources/art-of-the-islamic-world/unit-two/proportional-scripts). Nomes usuais: thuluth, naskh, muḥaqqaq, rayḥānī, tawqīʿ, riqāʿ (thuluth, muḥaqqaq, tawqīʿ e riqāʿ aparecem em [Yaghan 2020](https://pmc.ncbi.nlm.nih.gov/articles/PMC7255603/); a lista completa das seis não foi confirmada numa página aberta).
- Nenhum exemplar da caligrafia de Ibn Muqla sobreviveu; seu método é conhecido por ter influenciado uma ou duas gerações de calígrafos — [Edinburgh Scholarship Online (resumo do buscador; autor não exibido)](https://dbpia.nl.go.kr/edinburgh-scholarship-online/book/42231/chapter/356362094)
- Um estudo distingue o *mansūb* (sistema de Ibn Muqla baseado em pontos) de um segundo sistema chamado *mawzūn* — [resumo do buscador, fonte não confirmada](https://doaj.org/article/c7d24e60b90c4639b4e9a1d6700403f5)
- O Met descreve um sistema de escritas cursivas proporcionais codificado entre os séculos X e XIII — [Met Museum (resumo do buscador)](https://www.metmuseum.org/learn/educators/curriculum-resources/art-of-the-islamic-world/unit-two/proportional-scripts)

### Inferences
- Sugestão de paralelo: a nuqṭa é um "token primitivo" (a unidade base, como os 4 px do grid); alif = N pontos e círculo = alif são "tokens derivados/alias". As letras não guardam valores próprios: são regras sobre a unidade. É o mesmo princípio de "raio interno = raio externo − padding".
- O teste dos três ou quatro alifs com espaços iguais é, na prática, um teste de consistência (uma "asserção" visual), parecido com um lint ou teste de design.
- Honestidade: o número de pontos varia por escrita e por autor. A melhor leitura é "cada escrita é um tema com valores próprios sobre a mesma regra", não "um número fixo universal". Essa variação é ela mesma um bom paralelo com temas ou modos de tokens.

### Gaps
- Não consegui abrir a página do Met (erro 429) nem o artigo de Tabbaa (Ars Orientalis); os dados do Met vêm do resumo do buscador.
- A faixa "5–7 no naskh, 7–9 no thuluth" pedida não aparece nesses termos nas fontes lidas: al-Hītī dá 9 para thuluth e muḥaqqaq. Não achei contagem medieval específica para o naskh.

## 2. Ibn al-Bawwāb, Yāqūt e o cálamo (qalam): um parâmetro da ferramenta define o peso de tudo

### Takeaway
A largura da ponta do cálamo é literalmente a unidade de medida (o ponto), e o ângulo de corte e de apoio define o contraste do traço. Yāqūt al-Mustaʿṣimī (m. 1298) é tradicionalmente creditado por trocar o corte reto pelo corte oblíquo, um ajuste de ferramenta que mudou a aparência de toda a escrita.

### Cited Findings
- O qalam é um caniço cortado e apontado numa ponta curta em forma de traço; a espessura do traço varia com o ângulo e o movimento da mão. O ângulo de apoio (α) é medido a partir da horizontal, e a largura do alif = S·cos α (S = lado do ponto) — [Yaghan 2020](https://pmc.ncbi.nlm.nih.gov/articles/PMC7255603/)
- As Seis Penas são codificações das letras medidas em pontos rômbicos que refletem a espessura da ponta do cálamo — [resumo do buscador, madegooddesigns.com (fonte secundária)](https://madegooddesigns.com/yaqut-al-mustasimi/)
- Ibn al-Bawwāb (m. 1022) é descrito como quem depois criou a escrita redonda padronizada; ele aperfeiçoou o estilo baseado em proporções — [Yaghan 2020](https://pmc.ncbi.nlm.nih.gov/articles/PMC7255603/); [Wikipedia, Ibn Muqla](https://www.Wikipedia.com/wiki/Ibn_Muqla)
- Yāqūt é creditado por substituir o corte reto do cálamo de Ibn Muqla por um corte oblíquo, que deu à escrita uma aparência mais elegante — [Wikipedia, Yaqut al-Musta'simi](https://en.wikipedia.org/wiki/Yaqut_al-Musta%27simi)
- Qadi Ahmad, biógrafo do séc. XVI, diz que Yāqūt seguiu a tradição de Ibn al-Bawwāb mas alterou o aparo do cálamo e o corte da ponta — [Oliver Hoare, "The Calligrapher's Craft" (resumo do buscador)](https://oliverhoareltd.com/?p=3881)
- Ressalva acadêmica: o papel real de cada figura é debatido, e estudos modernos tendem a mostrar um desenvolvimento mais gradual que o relato tradicional do gênio individual — [Oxford ORA (resumo do buscador; o PDF deu 403)](https://ora.ox.ac.uk/objects/uuid:dbd5426c-dba5-4716-b6be-7d8166dca2b7/files/m65c43dce71b15a489f5ee93d1bf4751d)
- Conselho atribuído a ʿAlī ibn Abī Ṭālib sobre o cálamo: abrir a ponta, engrossar a lâmina, inclinar para a direita para embelezar a escrita (Nahj al-Balāgha, dito 315, segundo [hadith.net](https://hadith.net/en/n3668-e33903-p1.html), resumo do buscador). Outra versão, ao seu escriba ʿUbaydullāh ibn Abī Rāfiʿ, pede para afiar o cálamo, deixar espaço aberto entre as linhas e aproximar as letras — [texto no CTAN, khatt-en.tex (sem tradutor nem citação primária)](https://tug.ctan.org/macros/context/base/tex/misc/khatt-en.tex)

### Inferences
- Sugestão de paralelo forte: no Maktub, a espessura do traço do ícone é calculada a partir do tamanho do texto por uma equação. Na caligrafia, a largura da ponta é ao mesmo tempo a espessura do traço e a unidade de proporção, e a largura do alif é função do ângulo (S·cos α). Em ambos os casos, um parâmetro da ferramenta gera o peso de tudo.
- O caso de Yāqūt é como "trocar um token na raiz": uma única mudança no corte da ponta mudou o estilo de uma tradição inteira.
- O conselho atribuído a ʿAlī é uma especificação de espaçamento (entrelinha aberta, letras próximas), parecida com tokens de espaçamento. Atribuição tradicional, sem verificação filológica.

### Gaps
- Não achei fonte técnica com o ângulo de corte exato (graus) por escrita; Yaghan diz explicitamente que não especifica o ângulo de corte.
- Britannica não foi consultada diretamente (o buscador não retornou o verbete).

## 3. Kufic quadrado (kūfī murabbaʿ) e bannāʾī: escrever numa grade

### Takeaway
O kufic quadrado é feito só de ângulos retos e é visto como uma adaptação arquitetônica do kufic, montada com tijolos quadrados. A técnica bannāʾī alterna tijolos vitrificados e lisos para formar padrões ou nomes sagrados, e os artesãos reproduziam o desenho quadrado por quadrado a partir de um papel quadriculado: uma escrita literalmente em "pixels".

### Cited Findings
- Bannāʾī é uma arte decorativa arquitetônica iraniana que alterna azulejos vitrificados e tijolos lisos para formar padrões geométricos ou escrever nomes sagrados e frases piedosas; em relevo chama-se *hazārbāf* ("mil tramas") — [Wikipedia, Banna'i](https://en.wikipedia.org/wiki/Banna%27i)
- O kufic quadrado é uma forma da escrita kufic feita só de ângulos retos, tida como adaptação arquitetônica; as inscrições eram geralmente montadas com tijolos quadrados — [Wikipedia, Banna'i](https://en.wikipedia.org/wiki/Banna%27i)
- Um pedreiro ou azulejista do mundo persa que trabalhasse a partir de um desenho normalmente o reproduzia quadrado por quadrado a partir de um desenho quadriculado — [resultado do buscador (fonte da busca "square Kufic banna'i"; atribuição exata à página não confirmada)](https://majnouna.substack.com/p/walls-that-speak-part-1)
- A caligrafia kufic quadrada costuma ser feita dentro de uma grade, muitas vezes um quadrado com número ímpar de linhas e colunas — [GeoGebra (fonte secundária)](https://www.geogebra.org/m/vqnt2drq)
- A Make: chama a técnica de "pixels antigos" e menciona uma parede bannāʾī na Mesquita Jameh de Isfahan — [Makezine, "Heirloom Tech: The Ancient Pixels of Banna'i Brickwork"](https://makezine.com/article/craft/heirloom-tech-ancient-pixels-bannai-brickwork/)
- Cronologia: a técnica surge na Síria e no Iraque no séc. VIII; a escrita mais antiga em tijolo é a de um minarete de Ghazni (c. 1100); a técnica amadurece nos períodos seljúcida e timúrida. Isfahan: o minarete Chehel Dokhtaran (1107–1108) é um dos exemplos mais antigos de tijolo com triângulos, quadrados, octógonos e cruzes. O mausoléu de Khoja Ahmed Yasavi traz nomes em kufic quadrado de tijolo azul — [Wikipedia, Banna'i](https://en.wikipedia.org/wiki/Banna%27i)
- As fontes divergem sobre a data do kufic quadrado como forma (uma fala em séc. XII, outra em séc. VIII para a técnica bannāʾī) — [resumo do buscador](https://Www.Wikipedia.org/wiki/Kufic); [Makezine](https://makezine.com/2016/12/09/heirloom-tech-ancient-pixels-bannai-brickwork)

### Inferences
- Sugestão de paralelo: o kufic quadrado é o antecessor direto da estética de pixel e monoespaçada do Maktub. A unidade é o tijolo, tudo cai na grade, e o desenho é transmitido como uma matriz (papel quadriculado), como um bitmap ou um grid de 4 px.
- A matriz transmitida do desenhista para o pedreiro é análoga a uma especificação declarativa: o pedreiro executa o "o quê" quadrado por quadrado.

### Gaps
- Não há estudo arquitetônico detalhado de uma grade bannāʾī específica de Isfahan nas fontes abertas; a Encyclopaedia Iranica só apareceu como resultado sem texto.

## 4. Ijāza (icazet): certificação a partir de modelos copiados

### Takeaway
Na tradição (sobretudo otomana), o aluno copiava linhas-modelo escritas pelo mestre (meşk) até que um ou mais mestres aprovassem suas cópias e lhe concedessem a ijāza: a permissão para assinar o próprio trabalho ("kataba", "escreveu"). Isso criava uma linhagem quase genealógica de mestre para aluno.

### Cited Findings
- O mestre escrevia uma linha-modelo (meşk) na frente do aluno; o aluno trazia uma cópia para ser julgada — [resumo do buscador, materiais de várias instituições](https://digital.library.mcgill.ca/strokes_hairlines/browse.php?p=003)
- Para receber o diploma, o aluno copiava (taqlīd) várias linhas que precisavam ser aprovadas por um ou mais mestres cossignatários (Safwat 1996, p. 40) — [resumo do buscador; Walters Art Museum](https://art.thewalters.org/detail/22426/ottoman-diploma-in-calligraphy-2/)
- A frase-chave concedia a permissão de usar a palavra "kataba" ao final de uma peça; os certificados eram escritos numa escrita chamada khaṭṭ al-ijāza — [Library of Congress (resumo do buscador; página deu 403)](https://www.loc.gov/item/2019714485)
- A fórmula padrão dá ao aluno permissão para "registrar seu nome sob o que escreveu"; o treino começa com as letras uma a uma, depois palavras e frases; thuluth e naskh costumam ser ensinados juntos. Exemplos: icazetname de 1748 (Isl. Ms. 438, por Hocazade Seyyid Ahmed); diploma de 1907 endossado por Hasan Rıza e Mehmed Nazîf; diploma de 2014–2015 (Aydın Kızılyar), o que mostra que a prática continua — [University of Michigan Library](https://blogs.lib.umich.edu/beyond-reading-room/outstanding-icazetname-isl-ms-438)
- Walters W.674: ijāza concedida a Muḥammad Ḥilmī Afandī em 1219 H (1804–5), com aprovação de vários mestres — [Walters Art Museum](https://art.thewalters.org/object/W.674/)

### Inferences
- Sugestão de paralelo: o meşk funciona como "documentação canônica e exemplos de referência"; a ijāza é como um review e aprovação (PR aprovado por mantenedores) antes de alguém poder "assinar" o próprio trabalho. A linhagem lembra o histórico do controle de versão.

### Gaps
- As afirmações sobre meşk, taqlīd e kataba vêm de resumos do buscador; as páginas da LoC e do Walters (PDF) não foram abertas por completo.

## 5. Lado software: declarativo, fonte única da verdade, design tokens (W3C DTCG), infraestrutura como código

### Takeaway
A especificação de formato de design tokens do W3C Design Tokens Community Group chegou à primeira versão estável (2025.10) em 28/10/2025: tokens em JSON, com aliases e referências entre tokens. O estilo declarativo descreve o estado desejado ("o quê"), não os passos ("como"). Infraestrutura como código trata os arquivos de definição versionados como a documentação e a fonte da verdade.

### Cited Findings
- O DTCG anunciou a primeira versão estável da especificação (2025.10) em 28/10/2025 — [W3C DTCG blog](https://w3.org/community/design-tokens/2025/10/28/design-tokens-specification-reaches-first-stable-version/); [Final Community Group Report](https://www.w3.org/community/reports/design-tokens/CG-FINAL-format-20251028/)
- Definição: um (design) token é "informação associada a um nome legível por humanos, no mínimo um par nome/valor". Objetivo: um formato de arquivo para trocar tokens entre ferramentas. Status: "considerada estável", mas é um relatório de Community Group, "não é um padrão W3C nem está no Standards Track" — [Design Tokens Format Module 2025.10](https://www.designtokens.org/tr/2025.10/format/)
- Os arquivos de tokens são JSON; media type preferido `application/design-tokens+json`; extensões `.tokens` ou `.tokens.json` — [Format Module 2025.10](https://www.designtokens.org/tr/2025.10/format/)
- O valor de um token pode ser uma referência a outro token; "alias" e "referência" são sinônimos na spec — [Format Module 2025.10](https://www.designtokens.org/tr/2025.10/format/)
- Módulos irmãos: Color e Resolver (2025.10); o Resolver trata tokens em vários contextos, como temas claro e escuro — [Resolver Module 2025.10](https://www.w3.org/community/reports/design-tokens/CG-FINAL-resolver-20251028/)
- Declarativo vs imperativo é essencialmente "o quê" vs "como": o declarativo descreve o estado-alvo; o imperativo descreve como a infraestrutura deve ser mudada — [Wikipedia, Infrastructure as code](https://www.Wikipedia.org/wiki/Infrastructure_as_Code). No declarativo, declara-se o estado final sem dizer como alcançá-lo; no imperativo, um script executa os passos — [Microsoft Learn](https://learn.microsoft.com/en-us/training/modules/explore-infrastructure-code-configuration-management/4-understand-imperative-versus-declarative-configuration)
- Martin Fowler (1/3/2016): infraestrutura como código é "a abordagem de definir infraestrutura de computação e rede por meio de código-fonte"; práticas: toda configuração em arquivos de definição executáveis, todo o código em controle de versão, e sistemas autodocumentados (o código é documentação precisa e executada de forma consistente) — [martinfowler.com](https://martinfowler.com/bliki/InfrastructureAsCode.html)

### Inferences
- Sugestão de paralelo central: "maktub" = "está escrito". No Maktub, o JSON de tokens é o lugar onde as coisas estão escritas, e o resto do sistema deriva dele (fonte única da verdade, declarativa). Na caligrafia proporcional, as regras (ponto, alif, círculo) estão "escritas" e cada letra é derivada delas.
- Os aliases do DTCG (um token aponta para outro) correspondem às razões da caligrafia (alif = N pontos; círculo = alif; partes = frações do alif).
- O módulo Resolver (temas, contextos) espelha o fato de que cada escrita das Seis Penas usa contagens diferentes sobre a mesma gramática.
- Cuidado ao escrever: chamar a spec do DTCG de "padrão W3C" é incorreto; é um relatório final de Community Group, estável.

### Gaps
- Não busquei uma definição formal e autoritativa de "single source of truth" (o termo vem de gestão de dados e não tem órgão definidor único).
- Citações clássicas: "a boa caligrafia aumenta a clareza da verdade" é atribuída ao Profeta em [al-islam.org](https://al-islam.org/node/176396) e [hadith.net](https://hadith.net/en/n3668-e33903-p1.html), não a ʿAlī. "A escrita é a língua da mão" é atribuída a ʿAlī em fontes secundárias sem referência primária. Tratar ambas como "atribuídas", nunca como verificadas.
