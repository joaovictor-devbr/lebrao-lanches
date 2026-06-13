// Importa o React
import React from "react";

// Importa o ReactDOM
import ReactDOM from "react-dom/client";

// Importa o componente principal
import App from "./App";

// Importa o css global
import "./global.css";

/*
  Procura a div com id="root"
  que está dentro do index.html
*/
ReactDOM.createRoot(
  document.getElementById("root")
).render(

  /*
    Modo estrito do React.

    Ajuda a detectar problemas durante o desenvolvimento.
  */
  <React.StrictMode>
    <App />
  </React.StrictMode>

);