import React from "react";
import ReactDOM from "react-dom/client";
import { HashRouter } from "react-router-dom";
import App from "./App";
import { I18nProvider } from "./i18n";
import { ProgressProvider } from "./useProgress";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <HashRouter>
      <I18nProvider>
        <ProgressProvider>
          <App />
        </ProgressProvider>
      </I18nProvider>
    </HashRouter>
  </React.StrictMode>
);
