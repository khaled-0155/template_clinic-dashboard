import { Avatar, Button, Card, Table, Tag } from "antd";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { AppointmentsAPI } from "../../api/endpoints";
import useGet from "../../hooks/useGet";

const AllAppointments = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const { data = [], isLoading } = useGet(["appointments"], AppointmentsAPI);

  const statusMap = {
    confirmed: { text: t("appointment.status.confirmed"), color: "green" },
    cancelled: { text: t("appointment.status.cancelled"), color: "red" },
    checked: { text: t("appointment.status.checked"), color: "cyan" },
    schedule: { text: t("appointment.status.schedule"), color: "blue" },
  };

  const columns = [
    {
      title: t("appointment.table.doctor"),
      render: (_, record) => (
        <div className="table-user">
          <Avatar src={record.doctor.avatar} />
          <div>
            <div className="name">{record.doctor.name}</div>
            <div className="sub">{record.doctor.specialty}</div>
          </div>
        </div>
      ),
    },
    {
      title: t("appointment.table.patient"),
      render: (_, record) => (
        <div className="table-user">
          <Avatar src={record.patient.avatar} />
          <div>
            <div>
              <div className="name">{record.patient.name}</div>
              <div className="sub">{record.patient.phone}</div>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: t("appointment.table.dateTime"),
      render: (_, record) => `${record.date} ${record.time}`,
    },
    {
      title: t("appointment.table.mode"),
      dataIndex: "mode",
    },
    {
      title: t("appointment.table.status"),
      render: (_, record) => {
        const status = statusMap[record.status];
        return <Tag color={status.color}>{status.text}</Tag>;
      },
    },
  ];

  return (
    <Card
      title={t("appointment.allAppointments")}
      extra={
        <Button size="small" onClick={() => navigate("/appointments")}>
          {t("common.viewAll")}
        </Button>
      }
    >
      <Table
        rowKey="id"
        columns={columns}
        dataSource={data}
        pagination={false}
        loading={isLoading}
      />
    </Card>
  );
};

export default AllAppointments;
