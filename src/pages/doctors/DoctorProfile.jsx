import { Col, Row, Skeleton } from "antd";
import { useTranslation } from "react-i18next";
import { doctorDashboardStatsAPI, DoctorDetailsAPI } from "../../api/endpoints";
import PageSection from "../../components/common/PageSection";
import ProfileHeaderCard from "../../components/common/ProfileHeaderCard";
import AppointmentStatisticsCard from "../../components/dashboard/AppointmentStatisticsCard";
import DoctorSchedule from "../../components/dashboard/DoctorSchedule";
import StatCard from "../../components/dashboard/StatCard";
import TopPatients from "../../components/dashboard/TopPatients";
import useGet from "../../hooks/useGet";
import { doctorStatsConfig } from "../../utils/dummyData";

const DoctorProfilePage = () => {
  const { t } = useTranslation();
  const { data: stats = [], isLoading: statsLoading } = useGet(
    ["doctor-dashboard-stats"],
    doctorDashboardStatsAPI,
  );

  const { data: doctor = {}, isLoading: doctorLoading } = useGet(
    ["doctor-details"],
    DoctorDetailsAPI,
  );

  return (
    <div className="doctor-profile-page">
      {/* 🔷 HEADER */}
      {doctorLoading ? (
        <Skeleton active paragraph={{ rows: 2 }} />
      ) : (
        <ProfileHeaderCard user={doctor} type="doctor" />
      )}

      {/* 🔷 STATS */}
      <Row gutter={[16, 16]} className="dashboard-section">
        {statsLoading
          ? Array.from({ length: 4 }).map((_, i) => (
              <Col xs={24} sm={12} lg={6} key={i}>
                <Skeleton active paragraph={{ rows: 2 }} />
              </Col>
            ))
          : stats.map((stat) => (
              <Col xs={24} sm={12} lg={6} key={stat.key}>
                <StatCard
                  title={t(stat.titleKey)}
                  value={stat.value}
                  icon={doctorStatsConfig[stat.key]?.icon}
                  color={stat.color}
                  percent={stat.percent}
                  trend={stat.trend}
                  data={stat.chart}
                />
              </Col>
            ))}
      </Row>

      {/* 🔷 SCHEDULE */}
      <DoctorSchedule />

      {/* 🔷 ANALYTICS */}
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
          <PageSection title="doctor.top_patients">
            <TopPatients />
          </PageSection>
        </Col>
      </Row>
    </div>
  );
};

export default DoctorProfilePage;
