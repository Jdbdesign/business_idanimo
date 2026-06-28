import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { router } from "./router";
import { RoleProvider } from "./hooks/useRole";
import { AppDataProvider } from "./store/AppData";
import "./styles/index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <AppDataProvider>
      <RoleProvider>
        <RouterProvider router={router} />
      </RoleProvider>
    </AppDataProvider>
  </React.StrictMode>,
);
