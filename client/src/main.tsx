// Entry website: sama seperti main.tsx Space, bedanya QueryClient dibuat
// sendiri (di Muse disediakan SDK) dan PWA didaftarkan.
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import { initPwa } from "./pwa";
import "./theme.css";

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: 1, staleTime: 0 } },
});
const rootEl = document.getElementById("root");
if (!rootEl) throw new Error("Elemen #root tidak ditemukan di index.html.");
initPwa();
createRoot(rootEl).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </StrictMode>,
);
