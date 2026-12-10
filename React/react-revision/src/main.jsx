import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Home1 from "./new.jsx";
// import App from './App.jsx'
import Home from "./Home.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Home1 />
  </StrictMode>,
);
