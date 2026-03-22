import {
  CalendarOutlined,
  DollarOutlined,
  TeamOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { Col, Row, Skeleton } from "antd";
import { useTranslation } from "react-i18next";
import { DashboardStatsAPI } from "../../api/endpoints";
import useGet from "../../hooks/useGet";
import StatCard from "./StatCard";

const iconMap = {
  patients: <UserOutlined />,
  appointments: <CalendarOutlined />,
  doctors: <TeamOutlined />,
  transactions: <DollarOutlined />,
};

const StatsGrid = () => {
  const { t } = useTranslation();

  const { data, isLoading } = useGet(["dashboard-stats"], DashboardStatsAPI);

  if (isLoading) return <Skeleton active />;

  return (
    <Row gutter={16}>
      {data?.map((stat) => (
        <Col xs={24} md={12} lg={6} key={stat.key}>
          <StatCard
            title={t(stat.titleKey)}
            value={stat.value}
            icon={iconMap[stat.key]}
            color={stat.color}
            percent={stat.percent}
            trend={stat.trend}
            data={stat.chart}
          />
        </Col>
      ))}
    </Row>
  );
};

export default StatsGrid;
