import {
  CalendarOutlined,
  DeleteOutlined,
  EditOutlined,
  EyeOutlined,
} from "@ant-design/icons";
import { Avatar, Button, Modal, Space, Tag, Typography } from "antd";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { AppointmentsAPI } from "../../api/endpoints";
import AppointmentDetailsDrawer from "../../components/common/AppointmentDetailsDrawer";
import AppointmentForm from "../../components/common/AppointmentForm";
import DataTable from "../../components/common/DataTable";
import useGet from "../../hooks/useGet";

const { confirm } = Modal;
const { Text } = Typography;

const statusColors = {
  confirmed: "green",
  cancelled: "red",
  checked: "blue",
  schedule: "orange",
};

const AppointmentList = () => {
  const { t } = useTranslation();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [appointementDetailsOpen, setAppointementDetailsOpen] = useState(false);

  const { data: appointments } = useGet(["appointment"], AppointmentsAPI);

  // 🔹 Columns
  const columns = useMemo(
    () => [
      {
        title: t("appointments.doctor"),
        dataIndex: "doctor",
        key: "doctor",
        render: (doctor) => (
          <Space>
            <Avatar src={doctor.avatar} />
            <div>
              <div>{doctor.name}</div>
              <Text type="secondary" style={{ fontSize: 12 }}>
                {doctor.specialty}
              </Text>
            </div>
          </Space>
        ),
      },
      {
        title: t("appointments.patient"),
        dataIndex: "patient",
        key: "patient",
        render: (patient) => (
          <Space>
            <Avatar src={patient.avatar} />
            <div>
              <div>{patient.name}</div>
              <Text type="secondary" style={{ fontSize: 12 }}>
                {patient.phone}
              </Text>
            </div>
          </Space>
        ),
      },
      {
        title: t("appointments.date"),
        key: "date",
        render: (_, record) => (
          <div>
            <div>{record.date}</div>
            <Text type="secondary" style={{ fontSize: 12 }}>
              {record.time}
            </Text>
          </div>
        ),
      },
      {
        title: t("appointments.mode"),
        dataIndex: "mode",
        key: "mode",
        render: (mode) => (
          <Tag color={mode === "Online" ? "purple" : "cyan"}>
            {t(`appointments.mode_${mode.toLowerCase()}`)}
          </Tag>
        ),
      },
      {
        title: t("appointments.status"),
        dataIndex: "status",
        key: "status",
        render: (status) => (
          <Tag color={statusColors[status] || "default"}>
            {t(`appointments.status_${status}`)}
          </Tag>
        ),
      },
    ],
    [t],
  );

  // 🔹 Actions
  const renderActions = (record) => (
    <Space>
      <Button
        icon={<EyeOutlined />}
        size="small"
        onClick={() => setAppointementDetailsOpen(true)}
      />
      <Button
        icon={<EditOutlined />}
        size="small"
        onClick={() => setDrawerOpen(true)}
      />
      <Button
        icon={<DeleteOutlined />}
        danger
        size="small"
        onClick={() => {
          confirm({
            title: t("appointments.delete_title"),
            content: t("appointments.delete_confirm", {
              name: record.patient.name,
            }),
            okText: t("common.delete"),
            okType: "danger",
            cancelText: t("common.cancel"),
            centered: true,
            onOk() {
              console.log("delete", record);
            },
          });
        }}
      />
    </Space>
  );

  return (
    <div className="page-container">
      <DataTable
        columns={columns}
        data={appointments}
        rowKey="id"
        actions={renderActions}
        toolbarProps={{
          searchPlaceholder: t("appointments.search"),
          rightContent: [
            <Button
              onClick={() => setDrawerOpen(true)}
              icon={<CalendarOutlined />}
              type="primary"
            >
              {t("appointments.new")}
            </Button>,
          ],
        }}
      />

      <AppointmentForm
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onSuccess={() => setDrawerOpen(false)}
      />

      <AppointmentDetailsDrawer
        open={appointementDetailsOpen}
        onClose={() => setAppointementDetailsOpen(false)}
      />
    </div>
  );
};

export default AppointmentList;
