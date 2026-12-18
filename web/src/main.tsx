import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { AuthProvider } from "./auth/AuthContext";
import "./styles.css";

// src/pendo-build.js holds this build's ID. `npm run build` generates it, so it's absent in dev.
const pendoBuild = import.meta.glob<{ buildId: string }>("./pendo-build.js", { eager: true });
const buildId = pendoBuild["./pendo-build.js"]?.buildId;

// Boots Novus (Pendo) once, with an anonymous visitor. AuthProvider identifies the signed-in user.
pendo.initialize({
  visitor: { id: "" },
  ...(buildId ? { buildId } : {}),
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
