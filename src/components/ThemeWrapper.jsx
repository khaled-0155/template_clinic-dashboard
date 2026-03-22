import { ConfigProvider, theme as antdTheme } from "antd";
import { useTheme } from "../context/ThemeContext";

const { darkAlgorithm, defaultAlgorithm } = antdTheme;

function ThemeWrapper({ children }) {
  const { theme } = useTheme();

  return (
    <ConfigProvider
      theme={{
        algorithm: theme === "dark" ? darkAlgorithm : defaultAlgorithm,
        token: {
          colorPrimary: "#1677ff",
          borderRadius: 8,
        },
      }}
    >
      {children}
    </ConfigProvider>
  );
}

export default ThemeWrapper;
