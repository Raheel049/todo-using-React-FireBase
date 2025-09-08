import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";  // ✅ Router import
import App from "./App.jsx"; // apna App component

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />   {/* ✅ Router ke andar App */}
    </BrowserRouter>
  </React.StrictMode>
);
