import {
  CalendarOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  CloseCircleOutlined,
} from "@ant-design/icons";
import { Button, Col, Row, Skeleton, Space, Typography } from "antd";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { doctorDashboardStatsAPI } from "../../api/endpoints";
import AppointmentForm from "../../components/common/AppointmentForm";
import AllAppointments from "../../components/dashboard/AllAppointments";
import AppointmentStatisticsCard from "../../components/dashboard/AppointmentStatisticsCard";
import DoctorSchedule from "../../components/dashboard/DoctorSchedule";
import StatCard from "../../components/dashboard/StatCard";
import TopPatients from "../../components/dashboard/TopPatients";
import useGet from "../../hooks/useGet";

const { Title } = Typography;

const iconMap = {
  completed: <CheckCircleOutlined />,
  cancelled: <CloseCircleOutlined />,
  upcoming: <ClockCircleOutlined />,
  total: <CalendarOutlined />,
};

const DoctorDashboard = () => {
  const { t } = useTranslation();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const { data = [], isLoading } = useGet(
    ["doctor-dashboard-stats"],
    doctorDashboardStatsAPI,
  );

  return (
    <div className="doctor-dashboard">
      {/* Header */}
      <div className="dashboard-header">
        <Title level={4}>{t("doctorDashboard")}</Title>

        <Space>
          <Button
            icon={<CalendarOutlined />}
            onClick={() => setDrawerOpen(true)}
            type="primary"
          >
            {t("newAppointment")}
          </Button>
        </Space>
      </div>

      {/* Stats */}
      <Row gutter={[16, 16]} className="dashboard-section">
        {isLoading
          ? Array.from({ length: 4 }).map((_, i) => (
              <Col xs={24} sm={12} lg={6} key={i}>
                <Skeleton active paragraph={{ rows: 2 }} />
              </Col>
            ))
          : data.map((stat) => (
              <Col xs={24} sm={12} lg={6} key={stat.key}>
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

      <Row gutter={[16, 16]} className="dashboard-section">
        <Col span={24}>
          <DoctorSchedule />{" "}
        </Col>
      </Row>

      <Row gutter={[16, 16]} className="dashboard-section">
        <Col xs={24} lg={12}>
          <AppointmentStatisticsCard
            title="appointmentStatistics"
            period="monthly"
            onPeriodChange={(val) => console.log(val)}
            data={{
              completed: 260,
              pending: 21,
              cancelled: 50,
            }}
          />
        </Col>

        <Col xs={24} lg={12}>
          <TopPatients />
        </Col>
      </Row>

      <Row gutter={[16, 16]} className="dashboard-section">
        <Col span={24}>
          <AllAppointments />
        </Col>
      </Row>

      <AppointmentForm
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onSuccess={() => {
          setDrawerOpen(false);
        }}
      />
    </div>
  );
};

export default DoctorDashboard;
