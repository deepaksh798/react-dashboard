import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { ConfigProvider } from "antd";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "#111827", // green button like "Create Invoice"
          colorBgLayout: "#eef1f4", // app background
          colorBgContainer: "#ffffff", // cards, tables
          colorBorder: "#e5e7eb",
          colorText: "#111827",
          colorTextSecondary: "#6b7280",
          borderRadius: 10,
        },
        components: {
          Menu: {
            itemSelectedBg: "#e5e7eb", // soft gray selected bg
            itemSelectedColor: "#111827",
            itemActiveBg: "#e5e7eb",
            subMenuItemBg: "#f6f8fa",
          },
        },
      }}
    >
      <App />
    </ConfigProvider>
  </StrictMode>
);
