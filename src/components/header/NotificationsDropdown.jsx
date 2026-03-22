import { BellOutlined, ClockCircleOutlined } from "@ant-design/icons";
import { Avatar, Badge, Button, Divider, Dropdown, Spin } from "antd";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { NotificationsAPI } from "../../api/endpoints";
import useGet from "../../hooks/useGet";

import { useTranslation } from "react-i18next";

const NotificationContent = ({ close, notifications, isLoading }) => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handleNavigate = (path) => {
    close();
    navigate(path);
  };

  if (isLoading) {
    return (
      <div className="notifications-dropdown">
        <Spin style={{ padding: 20 }} />
      </div>
    );
  }

  return (
    <div className="notifications-dropdown">
      <div className="notifications-header">{t("notifications_title")}</div>

      <div className="notifications-list">
        {notifications.map((n) => (
          <div
            key={n.id}
            className="notification-item"
            onClick={() => handleNavigate("/notifications")}
          >
            <Avatar src={n.avatar} size={40}>
              {n.name?.charAt(0)}
            </Avatar>

            <div className="notification-body">
              <div className="notification-text">
                <strong>{n.name}</strong> {t(n.messageKey)}
              </div>

              <div className="notification-time">
                <ClockCircleOutlined />
                <span>{t(n.time)}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Divider style={{ margin: 0 }} />

      <div
        className="notifications-footer"
        onClick={() => handleNavigate("/notifications")}
      >
        {t("notifications_viewAll")}
      </div>
    </div>
  );
};

const NotificationsDropdown = () => {
  const [open, setOpen] = useState(false);

  const { data: notifications = [], isLoading } = useGet(
    ["notifications"],
    NotificationsAPI,
  );

  return (
    <Dropdown
      open={open}
      onOpenChange={setOpen}
      placement="bottomRight"
      trigger={["click"]}
      dropdownRender={() => (
        <NotificationContent
          close={() => setOpen(false)}
          notifications={notifications}
          isLoading={isLoading}
        />
      )}
    >
      <Badge count={notifications.length} size="small">
        <Button type="text" icon={<BellOutlined />} className="icon-btn" />
      </Badge>
    </Dropdown>
  );
};

export default NotificationsDropdown;
