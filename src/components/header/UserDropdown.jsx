import {
  LogoutOutlined,
  MessageOutlined,
  QuestionCircleOutlined,
  SettingOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { Avatar, Divider, Dropdown } from "antd";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

import { AuthContext } from "../../context/AuthContext";

const UserDropdown = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { user, logout } = useContext(AuthContext);

  const menuContent = (
    <div className="user-dropdown">
      {/* 🔷 HEADER */}
      <div className="user-dropdown-header">
        <div className="user-name">{user?.name || "User"}</div>
        <div className="user-email">{user?.email}</div>
      </div>

      {/* 🔷 MENU */}
      <div className="user-menu">
        <div
          className="user-menu-item"
          onClick={() => navigate("/settings/profile")}
        >
          <UserOutlined />
          <span>{t("profile")}</span>
        </div>

        <div className="user-menu-item">
          <MessageOutlined />
          <span>{t("chat")}</span>
        </div>

        <div className="user-menu-item">
          <QuestionCircleOutlined />
          <span>{t("support")}</span>
        </div>

        <div
          className="user-menu-item"
          onClick={() => navigate("/settings/profile")}
        >
          <SettingOutlined />
          <span>{t("settings")}</span>
        </div>
      </div>

      <Divider style={{ margin: "8px 0" }} />

      {/* 🔷 LOGOUT */}
      <div className="user-menu-item logout" onClick={logout}>
        <LogoutOutlined />
        <span>{t("logout")}</span>
      </div>
    </div>
  );

  return (
    <Dropdown
      placement="bottomRight"
      trigger={["click"]}
      dropdownRender={() => menuContent}
    >
      <Avatar
        size={36}
        src={user?.avatar || user?.image || "/images/users/user-01.jpg"}
        style={{ cursor: "pointer" }}
      >
        {user?.name?.[0] || "U"}
      </Avatar>
    </Dropdown>
  );
};

export default UserDropdown;
