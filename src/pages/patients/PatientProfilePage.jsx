import { CalendarOutlined, PlusOutlined } from "@ant-design/icons";
import { Button, Col, Row, Skeleton } from "antd";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { PatientDetailsAPI } from "../../api/endpoints";
import AppointmentDetailsDrawer from "../../components/common/AppointmentDetailsDrawer";
import AppointmentForm from "../../components/common/AppointmentForm";
import AssignPackageModal from "../../components/common/AssignPackageModal";
import BasicTable from "../../components/common/BasicTable";
import ProfileHeaderCard from "../../components/common/ProfileHeaderCard";
import useGet from "../../hooks/useGet";
import {
  getAppointmentsColumns,
  getDiagnosesColumns,
  getPackagesColumns,
  getSessionsColumns,
} from "../../utils/tables";

const PatientProfilePage = () => {
  const { t } = useTranslation();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [appointementDetailsOpen, setAppointementDetailsOpen] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [openAssign, setOpenAssign] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState(null);

  const { data, isLoading } = useGet(["patient-details"], PatientDetailsAPI);

  const handleView = (record) => {
    setSelectedRecord(record);
    setAppointementDetailsOpen(true);
  };
  return (
    <div className="doctor-profile-page">
      {/* 🔷 HEADER */}
      {isLoading ? (
        <Skeleton active paragraph={{ rows: 2 }} />
      ) : (
        <ProfileHeaderCard user={data} type="patient" />
      )}

      {/* 🔷 TOP TABLES */}
      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <BasicTable
            title={t("patient.packages")}
            columns={getPackagesColumns(t)}
            data={data?.packages || []}
            loading={isLoading}
            extra={
              <Button
                onClick={() => {
                  setOpenAssign(true);
                  setSelectedPatient(data);
                }}
                type="primary"
                icon={<PlusOutlined />}
              >
                {t("patient.assign_package")}
              </Button>
            }
          />
        </Col>

        <Col xs={24} lg={12}>
          <BasicTable
            title={t("patient.sessions")}
            columns={getSessionsColumns(t, handleView)}
            data={data?.sessions || []}
            loading={isLoading}
          />
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col span={24}>
          <BasicTable
            title={t("patient.diagnoses")}
            columns={getDiagnosesColumns(t)}
            data={data?.diagnoses || []}
            loading={isLoading}
          />
        </Col>
      </Row>

      {/* 🔷 APPOINTMENTS */}
      <Row gutter={[16, 16]}>
        <Col span={24}>
          <BasicTable
            title={t("patient.appointments")}
            columns={getAppointmentsColumns(t, handleView)}
            data={data?.appointments || []}
            loading={isLoading}
            extra={
              <Button
                icon={<CalendarOutlined />}
                type="primary"
                onClick={() => setDrawerOpen(true)}
              >
                {t("patient.book_appointment")}
              </Button>
            }
          />
        </Col>
      </Row>

      {/* 🔷 DRAWER */}
      <AppointmentForm
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onSuccess={() => setDrawerOpen(false)}
      />
      <AppointmentDetailsDrawer
        open={appointementDetailsOpen}
        onClose={() => setAppointementDetailsOpen(false)}
        appointment={selectedRecord} // ✅ PASS DATA
      />
      <AssignPackageModal
        open={openAssign}
        onClose={() => setOpenAssign(false)}
        defaultPatientId={selectedPatient?.id}
      />
    </div>
  );
};

export default PatientProfilePage;
