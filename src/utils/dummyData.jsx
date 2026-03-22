import {
  CalendarOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  CloseCircleOutlined,
} from "@ant-design/icons";

export const doctorStatsConfig = {
  completed: {
    icon: <CheckCircleOutlined />,
  },
  cancelled: {
    icon: <CloseCircleOutlined />,
  },
  upcoming: {
    icon: <ClockCircleOutlined />,
  },
  total: {
    icon: <CalendarOutlined />,
  },
};

export const departments = [
  { value: "cardiology", labelKey: "department.cardiology" },
  { value: "orthopedics", labelKey: "department.orthopedics" },
];

export const specializations = [
  { value: "heart", labelKey: "specialization.heart" },
  { value: "bones", labelKey: "specialization.bones" },
];

export const genders = [
  { value: "male", labelKey: "gender.male" },
  { value: "female", labelKey: "gender.female" },
];

export const languages = [
  { value: "en", labelKey: "language.english" },
  { value: "ar", labelKey: "language.arabic" },
];
