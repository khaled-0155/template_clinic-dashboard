import {
  BankOutlined,
  CalendarOutlined,
  DashboardOutlined,
  DollarOutlined,
  MessageOutlined,
  SafetyOutlined,
  SettingOutlined,
  TeamOutlined,
  UserOutlined,
  UserSwitchOutlined,
} from "@ant-design/icons";

export const sidebarItems = (t) => [
  {
    type: "group",
    label: t("main"),
    children: [
      {
        key: "dashboard",
        icon: <DashboardOutlined />,
        label: t("dashboard"),
        children: [
          {
            key: "/dashboard/admin",
            label: t("adminDashboard"),
          },
          {
            key: "/dashboard/doctor",
            label: t("doctorDashboard"),
          },
        ],
      },
      {
        key: "/appointments/calendar",
        icon: <CalendarOutlined />,
        label: t("calendar"),
      },
      {
        key: "/notifications",
        icon: <MessageOutlined />,
        label: t("notifications"),
      },
    ],
  },

  {
    type: "group",
    label: t("management"),
    children: [
      {
        key: "/patients",
        icon: <UserOutlined />,
        label: t("patients"),
        children: [
          { key: "/patients", label: t("patientsList") },
          { key: "/patients/create", label: t("add") + " " + t("patient") },
        ],
      },
      {
        key: "/doctors",
        icon: <TeamOutlined />,
        label: t("doctors"),
        children: [
          { key: "/doctors", label: t("doctorsList") },
          { key: "/doctors/create", label: t("add") + " " + t("doctor") },
        ],
      },
      {
        key: "/appointments",
        icon: <CalendarOutlined />,
        label: t("appointments"),
        children: [
          { key: "/appointments", label: t("appointmentsList") },
          {
            key: "/appointments/calendar",
            label: t("calendarView"),
          },
        ],
      },

      // ✅ NEW
      {
        key: "/staff",
        icon: <UserSwitchOutlined />,
        label: t("staff"),
        children: [
          { key: "/staff", label: t("staffList") },
          { key: "/staff/create", label: t("add") + " " + t("staff") },
        ],
      },

      {
        key: "/roles",
        icon: <SafetyOutlined />,
        label: t("roles"),
        children: [
          { key: "/roles", label: t("rolesList") },
          { key: "/roles/create", label: t("add") + " " + t("role") },
        ],
      },
      {
        key: "/bills",
        icon: <DollarOutlined />,
        label: t("bills"),
        children: [
          { key: "/bills", label: t("billsList") },
          { key: "/bills/create", label: t("add") + " " + t("bill") },
        ],
      },
      {
        key: "/branches",
        icon: <BankOutlined />,
        label: t("branches"),
        children: [
          { key: "/branches", label: t("branchesList") },
          { key: "/branches/create", label: t("add") + " " + t("branch") },
        ],
      },
    ],
  },

  {
    type: "group",
    label: t("system"),
    children: [
      {
        key: "/settings/profile",
        icon: <SettingOutlined />,
        label: t("profileSettings"),
      },
    ],
  },
];
