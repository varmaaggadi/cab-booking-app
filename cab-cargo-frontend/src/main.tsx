import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css"; // or "./style.css" if that's what you have

ReactDOM.createRoot(document.getElementById("app") as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);