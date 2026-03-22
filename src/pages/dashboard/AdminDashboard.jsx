import { Col, DatePicker, Row, Typography } from "antd";
import { useTranslation } from "react-i18next";
import AllAppointments from "../../components/dashboard/AllAppointments";
import AppointmentStatistics from "../../components/dashboard/AppointmentStatistics";
import AppointmentsWidget from "../../components/dashboard/AppointmentsWidget";
import QuickModules from "../../components/dashboard/QuickModules";
import RecentTransactions from "../../components/dashboard/RecentTransactions";
import StatsGrid from "../../components/dashboard/StatsGrid";
import TopPatients from "../../components/dashboard/TopPatients";

const { Title } = Typography;
const { RangePicker } = DatePicker;

const AdminDashboard = () => {
  const { t } = useTranslation();

  return (
    <div className="admin-dashboard">
      {/* Header */}
      <div className="dashboard-header">
        <Title level={4}>{t("dashboard.welcomeAdmin")}</Title>
        <RangePicker />
      </div>

      {/* Stats */}
      <StatsGrid />

      {/* Appointment Statistics (FULL WIDTH) */}
      <Row gutter={[16, 16]} className="dashboard-row">
        <Col xs={24}>
          <AppointmentStatistics />
        </Col>
      </Row>

      {/* Quick Modules */}
      <QuickModules />

      {/* Calendar + Appointments Table */}
      <Row gutter={[16, 16]} className="dashboard-row">
        <Col xs={24} xl={8}>
          <AppointmentsWidget />
        </Col>

        <Col xs={24} xl={16}>
          <AllAppointments />
        </Col>
      </Row>

      {/* Patients + Transactions */}
      <Row gutter={[16, 16]} className="dashboard-row">
        <Col xs={24} lg={12}>
          <TopPatients />
        </Col>

        <Col xs={24} lg={12}>
          <RecentTransactions />
        </Col>
      </Row>
    </div>
  );
};

export default AdminDashboard;
