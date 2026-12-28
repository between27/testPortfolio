import React from "react";
import App from "./App";
import "./index.css";
import { createRoot } from "react-dom/client";

const container = document.getElementById("root")!;
container.replaceChildren();

createRoot(container).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
