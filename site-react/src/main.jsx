// Entrada do site em React. O tema, o fundo vivo, os ícones e o movimento são módulos que valem pra página toda.
import "@fontsource/ubuntu-sans/400.css";
import "@fontsource/ubuntu-sans/500.css";
import "@fontsource/ubuntu-sans/700.css";
import "@fontsource/ubuntu-sans-mono/400.css";
import "@fontsource/ubuntu-sans-mono/500.css";
import "./styles/tokens.css";
import "./styles/maktub.css";
import "./styles/site.css";
import "./styles/components.css";
import "./styles/react.css";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import "./scripts/theme.js";
import "./scripts/walls.js";
import "./scripts/icons.js";
import "./scripts/motion.js";
import "./scripts/diagram.js";
import "./scripts/g2.js";
import "./scripts/toc.js";
import "./scripts/logo.js";
import App from "./App.jsx";

createRoot(document.getElementById("app")).render(<BrowserRouter><App /></BrowserRouter>);
