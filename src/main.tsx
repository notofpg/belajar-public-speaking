import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import { initPwa } from "./pwa";
import "./theme.css";

const rootEl = document.getElementById("root");
if (!rootEl) throw new Error("Elemen #root tidak ditemukan di index.html.");
initPwa();
createRoot(rootEl).render(<StrictMode><App /></StrictMode>);
