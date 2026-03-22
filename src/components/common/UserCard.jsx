import { MailOutlined, MoreOutlined, PhoneOutlined } from "@ant-design/icons";
import { Avatar, Dropdown, theme, Typography } from "antd";
import { useTranslation } from "react-i18next";

const { Text } = Typography;

const UserCard = ({ user, type = "doctor", onAction }) => {
  const { t, i18n } = useTranslation();
  const { token } = theme.useToken();

  const isRTL = i18n.dir() === "rtl";
  const isDoctor = type === "doctor";

  const menu = {
    items: [
      { key: "view", label: t("actions.view") },
      { key: "edit", label: t("actions.edit") },
      { key: "delete", label: t("actions.delete") },
    ],
    onClick: ({ key }) => onAction?.(key, user),
  };

  return (
    <div
      className={`user-card ${isRTL ? "rtl" : ""}`}
      style={{
        background: token.colorBgContainer,
        border: `1px solid ${token.colorBorder}`,
        color: token.colorText,
      }}
    >
      {/* 🔷 HEADER */}
      <div className="card-header">
        <span
          className="user-id"
          style={{
            background: token.colorPrimaryBg,
            color: token.colorPrimary,
          }}
        >
          #{user.id}
        </span>

        <Dropdown menu={menu} trigger={["click"]}>
          <MoreOutlined className="menu-icon" />
        </Dropdown>
      </div>

      {/* 🔷 AVATAR */}
      <div className="avatar-wrapper">
        <Avatar size={70} src={user.avatar} />
        <span
          className={`status-dot ${
            user.status === "available" ? "active" : "inactive"
          }`}
          style={{
            background:
              user.status === "available"
                ? token.colorSuccess
                : token.colorError,
          }}
        />
      </div>

      {/* 🔷 NAME */}
      <div className="user-info">
        <h3>{user.name}</h3>
        <Text type="secondary">
          {isDoctor ? user.specialization : user.condition}
        </Text>
      </div>

      {/* 🔷 STATS */}
      <div
        className="stats"
        style={{
          border: `1px solid ${token.colorBorder}`,
        }}
      >
        {isDoctor ? (
          <>
            <div>
              <Text type="secondary">{t("user.experience")}</Text>
              <strong>
                {user.experience || "4+"} {t("user.years")}
              </strong>
            </div>
            <div>
              <Text type="secondary">{t("user.appointments")}</Text>
              <strong>{user.appointments || 200}</strong>
            </div>
          </>
        ) : (
          <>
            <div>
              <Text type="secondary">{t("user.age")}</Text>
              <strong>{user.age || 32}</strong>
            </div>
            <div>
              <Text type="secondary">{t("user.visits")}</Text>
              <strong>{user.visits || 12}</strong>
            </div>
          </>
        )}
      </div>

      {/* 🔷 CONTACT */}
      <div className="contact">
        <div>
          <MailOutlined /> <Text>{user.email}</Text>
        </div>
        <div>
          <PhoneOutlined /> <Text>{user.phone}</Text>
        </div>
      </div>
    </div>
  );
};

export default UserCard;
