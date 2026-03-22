import {
  CheckCircleOutlined,
  ClockCircleOutlined,
  EyeOutlined,
  InfoCircleOutlined,
  WarningOutlined,
} from "@ant-design/icons";
import { Button, Tag, Typography } from "antd";

const { Text } = Typography;

/* =========================================================
   🔹 CONFIG MAPS
========================================================= */

const severityMap = {
  high: { color: "red", icon: <WarningOutlined /> },
  medium: { color: "orange", icon: <InfoCircleOutlined /> },
  low: { color: "green", icon: <CheckCircleOutlined /> },
};

const statusMap = {
  ongoing: { color: "processing", icon: <ClockCircleOutlined /> },
  stable: { color: "blue", icon: <InfoCircleOutlined /> },
  resolved: { color: "success", icon: <CheckCircleOutlined /> },

  confirmed: { color: "green" },
  pending: { color: "orange" },
  cancelled: { color: "red" },
  completed: { color: "blue" },
};

/* =========================================================
   🔹 SHARED ACTION COLUMN
========================================================= */

const getViewColumn = (t, onView) => ({
  title: t("table.actions"),
  key: "actions",
  width: 80,
  render: (_, record) => (
    <Button type="text" icon={<EyeOutlined />} onClick={() => onView?.(record)}>
      {t("actions.view")}
    </Button>
  ),
});

/* =========================================================
   🔹 DIAGNOSES
========================================================= */

export const getDiagnosesColumns = (t) => [
  {
    title: t("table.diagnosis"),
    dataIndex: "title",
    render: (text) => <Text strong>{text}</Text>,
  },
  {
    title: t("table.severity"),
    dataIndex: "severity",
    render: (severity) => {
      const config = severityMap[severity];
      return (
        <Tag color={config?.color} icon={config?.icon}>
          {t(`severity.${severity}`)}
        </Tag>
      );
    },
  },
  {
    title: t("table.status"),
    dataIndex: "status",
    render: (status) => {
      const config = statusMap[status];
      return (
        <Tag color={config?.color} icon={config?.icon}>
          {t(`status.${status}`)}
        </Tag>
      );
    },
  },
  {
    title: t("table.doctor"),
    dataIndex: "doctor",
  },
  {
    title: t("table.date"),
    dataIndex: "date",
  },
];

/* =========================================================
   🔹 PACKAGES
========================================================= */

export const getPackagesColumns = (t) => [
  { title: t("table.package"), dataIndex: "name" },
  { title: t("table.total"), dataIndex: "total" },
  { title: t("table.used"), dataIndex: "used" },
  { title: t("table.remaining"), dataIndex: "remaining" },
];

/* =========================================================
   🔹 APPOINTMENTS
========================================================= */

export const getAppointmentsColumns = (t, onView) => [
  { title: t("table.date"), dataIndex: "date" },
  { title: t("table.time"), dataIndex: "time" },
  { title: t("table.doctor"), dataIndex: "doctor" },
  { title: t("table.branch"), dataIndex: "branch" },
  {
    title: t("table.status"),
    dataIndex: "status",
    render: (status) => {
      const config = statusMap[status];
      return <Tag color={config?.color}>{t(`status.${status}`)}</Tag>;
    },
  },

  // 🔥 ACTION
  getViewColumn(t, onView),
];

/* =========================================================
   🔹 SESSIONS
========================================================= */

export const getSessionsColumns = (t, onView) => [
  { title: t("table.date"), dataIndex: "date" },
  { title: t("table.time"), dataIndex: "time" },
  { title: t("table.doctor"), dataIndex: "doctor" },
  { title: t("table.branch"), dataIndex: "branch" },
  { title: t("table.package"), dataIndex: "package" },
  {
    title: t("table.progress"),
    dataIndex: "progress",
  },

  // 🔥 ACTION
  getViewColumn(t, onView),
];
