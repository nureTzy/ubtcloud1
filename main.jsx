import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import UBTTutor from "./ubt_tutor.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <UBTTutor />
  </StrictMode>
);
