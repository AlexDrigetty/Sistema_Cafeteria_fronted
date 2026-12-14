import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import { CarritoProvider } from "./context/CarritoProvider.jsx";
import { AuthProvider } from "./context/AuthProvider.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <CarritoProvider>
        <AuthProvider>
          <App />
        </AuthProvider>
      </CarritoProvider>
    </BrowserRouter>
  </StrictMode>,
);
