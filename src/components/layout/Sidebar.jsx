import { Layout, Menu, theme } from "antd";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { matchPath, useLocation, useNavigate } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";
import { sidebarItems } from "../../utils/sidebarItems";

const { Sider } = Layout;

const Sidebar = ({ collapsed }) => {
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const { theme: mode } = useTheme();
  const { token } = theme.useToken();

  const items = useMemo(() => sidebarItems(t), [t]);

  // 🔹 Navigation
  const onMenuClick = ({ key }) => {
    if (!key.includes(":")) navigate(key);
  };

  // 🔹 Selected key
  const selectedKey = useMemo(() => {
    const path = location.pathname;

    if (path === "/patients") return "/patients";
    if (path === "/patients/create") return "/patients/create";
    if (matchPath("/patients/:id/edit", path)) return "/patients/create";
    if (matchPath("/patients/:id", path)) return "/patients/profile";

    if (path === "/doctors") return "/doctors";
    if (path === "/doctors/create") return "/doctors/create";
    if (matchPath("/doctors/:id/edit", path)) return "/doctors/create";
    if (matchPath("/doctors/:id", path)) return "/doctors/profile";

    if (path.startsWith("/appointments")) return path;
    if (path.startsWith("/dashboard")) return path;

    return path;
  }, [location.pathname]);

  // 🔹 Parent open key
  const getParentKey = () => {
    const path = location.pathname;

    if (path.startsWith("/patients")) return "/patients";
    if (path.startsWith("/doctors")) return "/doctors";
    if (path.startsWith("/appointments")) return "/appointments";
    if (path.startsWith("/dashboard")) return "dashboard";

    return "";
  };

  const [openKeys, setOpenKeys] = useState([]);

  useEffect(() => {
    if (!collapsed) {
      setOpenKeys([getParentKey()]);
    }
  }, [location.pathname, collapsed]);

  const onOpenChange = (keys) => {
    setOpenKeys(keys);
  };

  // 🔥 IMPORTANT: stable structure (NO collapsed logic here)
  const enhanceItems = (items) =>
    items.map((group) => ({
      ...group,
      children: group.children?.map((item) => ({
        ...item,
        children: item.children?.map((child, index) => ({
          ...child,
          label: (
            <div className="menu-child-wrapper">
              {index !== 0 && <span className="line" />}
              <span className="dot" />
              <span className="label">{child.label}</span>
            </div>
          ),
        })),
      })),
    }));

  const menuItems = useMemo(() => enhanceItems(items), [items]);

  return (
    <Sider
      collapsed={collapsed}
      collapsible
      trigger={null}
      width={260}
      collapsedWidth={80}
      theme={mode === "dark" ? "dark" : "light"}
      className="sidebar"
      style={{
        background: token.colorBgContainer,
        borderRight: `1px solid ${token.colorBorder}`,
      }}
    >
      {/* 🔷 LOGO */}
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <img
            src={
              collapsed
                ? "/logo-icon.png"
                : mode === "dark"
                  ? "/logo-dark.png"
                  : "/logo.png"
            }
            alt="Clinic Dashboard"
          />
        </div>
      </div>

      {/* 🔷 MENU */}
      <Menu
        mode="inline"
        inlineCollapsed={collapsed} // 🔥 KEY FIX
        selectedKeys={[selectedKey]}
        openKeys={collapsed ? undefined : openKeys} // 🔥 KEY FIX
        onOpenChange={onOpenChange}
        items={menuItems}
        onClick={onMenuClick}
      />
    </Sider>
  );
};

export default Sidebar;
