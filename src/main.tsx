import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";

// Preserve bookmarks from the earlier hash-based router.
if (window.location.hash.startsWith("#/")) {
  const legacy = window.location.hash.slice(1);
  window.history.replaceState(null, "", legacy);
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
