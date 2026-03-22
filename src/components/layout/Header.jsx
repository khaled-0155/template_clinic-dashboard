import {
  CalendarOutlined,
  EnvironmentOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  MoonOutlined,
  SearchOutlined,
  SunOutlined,
} from "@ant-design/icons";
import { Button, Input, Layout, Space, theme } from "antd";
import { useTheme } from "../../context/ThemeContext";
import LanguageSwitcher from "../header/LanguageSwitcher";
import NotificationsDropdown from "../header/NotificationsDropdown";
import UserDropdown from "../header/UserDropdown";

const { Header } = Layout;

const HeaderBar = ({ collapsed, setCollapsed, pinned, setPinned }) => {
  const { theme: mode, toggleTheme } = useTheme();
  const { token } = theme.useToken();

  const toggleSidebar = () => {
    if (pinned) {
      setPinned(false);
      setCollapsed(true);
    } else {
      setPinned(true);
      setCollapsed(false);
    }
  };

  return (
    <Header
      className="app-header"
      style={{
        background: token.colorBgContainer,
        borderBottom: `1px solid ${token.colorBorder}`,
      }}
    >
      {/* LEFT */}
      <div className="header-left">
        <Button
          type="text"
          className="sidebar-toggle-btn"
          icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          onClick={toggleSidebar}
        />

        <div className="header-search">
          <Input
            placeholder="Search"
            prefix={<SearchOutlined />}
            suffix={<span className="search-shortcut">⌘</span>}
          />
        </div>
      </div>

      {/* RIGHT */}
      <Space size="large" className="header-actions">
        <Button className="ai-btn">
          <span className="ai-dot" />
          AI Assistance
        </Button>

        <Button type="text" icon={<CalendarOutlined />} className="icon-btn" />

        <Button
          type="text"
          icon={<EnvironmentOutlined />}
          className="icon-btn"
        />

        <Button
          type="text"
          icon={mode === "dark" ? <SunOutlined /> : <MoonOutlined />}
          className="icon-btn"
          onClick={toggleTheme}
        />

        <NotificationsDropdown />

        <LanguageSwitcher />

        <UserDropdown />
      </Space>
    </Header>
  );
};

export default HeaderBar;
