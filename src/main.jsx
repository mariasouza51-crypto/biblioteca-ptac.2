import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css"; // sem este import o Tailwind e o shadcn/ui ficam sem estilo
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
