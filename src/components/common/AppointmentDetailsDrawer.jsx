import {
  CalendarOutlined,
  ClockCircleOutlined,
  DollarOutlined,
  EditOutlined,
  FileTextOutlined,
  HomeOutlined,
  MedicineBoxOutlined,
  PlusOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { Button, Drawer, Spin, Tag } from "antd";
import dayjs from "dayjs";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { AppointmentsDetailsAPI } from "../../api/endpoints";
import useGet from "../../hooks/useGet";
import Field from "./Field";

export const renderStatus = (status, t) => {
  const map = {
    confirmed: "green",
    pending: "orange",
    cancelled: "red",
    completed: "blue",
  };

  return <Tag color={map[status]}>{t(`status.${status}`)}</Tag>;
};

const AppointmentDetailsDrawer = ({ open, onClose }) => {
  const { t } = useTranslation();

  const { data: appointment } = useGet(
    ["appointment-details"],
    AppointmentsDetailsAPI,
  );

  const [recordModalOpen, setRecordModalOpen] = useState(false);
  const [progressModalOpen, setProgressModalOpen] = useState(false);

  // 🔥 mock instead of API

  return (
    <Drawer
      open={open}
      width={520}
      onClose={onClose}
      title={t("appointment_details")}
      className="appointment-details-drawer"
    >
      {!appointment ? (
        <div className="drawer-loading">
          <Spin size="large" />
        </div>
      ) : (
        <>
          {/* 🔷 PATIENT */}
          <div className="section">
            <div className="section-header">
              <span className="icon patient">
                <UserOutlined />
              </span>
              <h3>{t("patient")}</h3>
            </div>

            <Field label={t("name")} value={appointment?.patient.name} />
            <Field label={t("phone")} value={appointment?.patient.phone} />
          </div>

          {/* 🔷 APPOINTMENT */}
          <div className="section">
            <div className="section-header">
              <span className="icon appointment">
                <CalendarOutlined />
              </span>
              <h3>{t("appointment")}</h3>
            </div>

            <Field
              label={t("date")}
              value={dayjs(appointment.date).format("YYYY-MM-DD")}
            />

            <Field
              label={t("time")}
              value={
                <>
                  <ClockCircleOutlined />{" "}
                  {dayjs(appointment.startTime).format("HH:mm")} -{" "}
                  {dayjs(appointment.endTime).format("HH:mm")}
                </>
              }
            />

            <Field
              label={t("status")}
              value={renderStatus(appointment.status, t)}
            />
          </div>

          {/* 🔷 DOCTOR */}
          <div className="section">
            <div className="section-header">
              <span className="icon doctor">
                <MedicineBoxOutlined />
              </span>
              <h3>{t("doctor")}</h3>
            </div>

            <Field label={t("doctor")} value={appointment.doctor.name} />

            <Field
              label={t("branch")}
              value={
                <>
                  <HomeOutlined /> {appointment.branch.name}
                </>
              }
            />
          </div>

          {/* 🔷 PAYMENT */}
          {appointment.transaction && (
            <div className="section">
              <div className="section-header">
                <span className="icon payment">
                  <DollarOutlined />
                </span>
                <h3>{t("payment")}</h3>
              </div>

              <Field
                label={t("amount")}
                value={appointment.transaction.amount}
              />
            </div>
          )}

          {/* 🔷 MEDICAL RECORD */}
          <div className="section medical">
            <div className="section-header">
              <span className="icon record">
                <FileTextOutlined />
              </span>

              <h3>{t("medical_record")}</h3>

              <Button
                size="small"
                type="primary"
                icon={
                  appointment.medicalRecord ? (
                    <EditOutlined />
                  ) : (
                    <PlusOutlined />
                  )
                }
                onClick={() => setRecordModalOpen(true)}
              >
                {appointment.medicalRecord ? t("edit") : t("add")}
              </Button>
            </div>

            {appointment.medicalRecord ? (
              <>
                {Object.entries(appointment.medicalRecord).map(
                  ([key, value]) => (
                    <div className="medical-block" key={key}>
                      <label>{t(key)}</label>
                      <p>{value || "-"}</p>
                    </div>
                  ),
                )}
              </>
            ) : (
              <p className="no-record">{t("no_medical_record")}</p>
            )}
          </div>

          {/* 🔷 PROGRESS */}
          <div className="section progress">
            <div className="section-header">
              <span className="icon progress">
                <FileTextOutlined />
              </span>

              <h3>{t("progress")}</h3>

              <Button
                size="small"
                type="primary"
                icon={
                  appointment.progress ? <EditOutlined /> : <PlusOutlined />
                }
                onClick={() => setProgressModalOpen(true)}
              >
                {appointment.progress ? t("edit") : t("add")}
              </Button>
            </div>

            {appointment.progress ? (
              <>
                {Object.entries(appointment.progress).map(([key, value]) => (
                  <div className="medical-block" key={key}>
                    <label>{t(key)}</label>
                    <p>{value || "-"}</p>
                  </div>
                ))}
              </>
            ) : (
              <p className="no-record">{t("no_progress_record")}</p>
            )}
          </div>
        </>
      )}
    </Drawer>
  );
};

export default AppointmentDetailsDrawer;
