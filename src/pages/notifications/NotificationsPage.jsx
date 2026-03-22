import {
  CheckOutlined,
  ClockCircleOutlined,
  DeleteOutlined,
} from "@ant-design/icons";
import {
  Avatar,
  Button,
  Card,
  Empty,
  Grid,
  List,
  Space,
  Spin,
  Tabs,
  Typography,
} from "antd";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { NotificationsAPI } from "../../api/endpoints";
import useGet from "../../hooks/useGet";

const { Text } = Typography;
const { useBreakpoint } = Grid;

const NotificationsPage = () => {
  const screens = useBreakpoint();
  const { t } = useTranslation();
  const isMobile = !screens.md;

  const [activeTab, setActiveTab] = useState("all");

  const { data: notifications = [], isLoading } = useGet(
    ["notifications"],
    NotificationsAPI,
  );

  const filteredNotifications = useMemo(() => {
    if (activeTab === "unread") {
      return notifications.filter((n) => !n.read);
    }
    return notifications;
  }, [notifications, activeTab]);

  return (
    <Card
      title={t("notifications_title")}
      extra={
        <Button
          type="primary"
          icon={<CheckOutlined />}
          size={isMobile ? "small" : "middle"}
        >
          {t("notifications_markAll")}
        </Button>
      }
    >
      <Tabs
        size={isMobile ? "small" : "middle"}
        activeKey={activeTab}
        onChange={setActiveTab}
        items={[
          { key: "all", label: t("notifications_all") },
          { key: "unread", label: t("notifications_unread") },
        ]}
      />

      {isLoading ? (
        <div style={{ padding: 40, textAlign: "center" }}>
          <Spin />
        </div>
      ) : filteredNotifications.length === 0 ? (
        <Empty description="No notifications" />
      ) : (
        <List
          itemLayout="horizontal"
          dataSource={filteredNotifications}
          renderItem={(item) => (
            <List.Item className="notification-row">
              <Avatar src={item.avatar} size={44}>
                {item.name?.charAt(0)}
              </Avatar>

              <div className="notification-content">
                <div className="notification-title">
                  <Text strong>{item.name}</Text>
                </div>

                <div className="notification-message">{t(item.messageKey)}</div>

                <div className="notification-footer">
                  <Space size={6}>
                    <ClockCircleOutlined />
                    <Text type="secondary">{t(item.time)}</Text>
                  </Space>

                  <Space className="notification-actions">
                    <Button size="small" type="text" icon={<CheckOutlined />} />

                    <Button
                      size="small"
                      type="text"
                      danger
                      icon={<DeleteOutlined />}
                    />
                  </Space>
                </div>
              </div>
            </List.Item>
          )}
        />
      )}
    </Card>
  );
};

export default NotificationsPage;
