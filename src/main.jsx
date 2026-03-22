import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "antd/dist/reset.css";
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./assets/styles/main.scss";
import ThemeWrapper from "./components/ThemeWrapper";
import { AuthProvider } from "./context/AuthContext";
import { ThemeProviderCustom } from "./context/ThemeContext";
import "./i18n";

const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <ThemeProviderCustom>
        <ThemeWrapper>
          <AuthProvider>
            <App />
          </AuthProvider>
        </ThemeWrapper>
      </ThemeProviderCustom>
    </QueryClientProvider>
  </React.StrictMode>,
);
