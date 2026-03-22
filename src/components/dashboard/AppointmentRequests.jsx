import {
  CalendarOutlined,
  CheckOutlined,
  ClockCircleOutlined,
  CloseOutlined,
} from "@ant-design/icons";
import { Avatar, Button, Card, Tag } from "antd";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { AppointmentsAPI } from "../../api/endpoints";
import useGet from "../../hooks/useGet";

const AppointmentRequests = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const { data: requests = [] } = useGet(
    ["appointment-requests"],
    AppointmentsAPI,
  );

  return (
    <Card
      title={t("appointment.requests")}
      extra={
        <Button
          size="small"
          type="default"
          onClick={() => navigate("/appointments")}
        >
          {t("appointment.allAppointments")}
        </Button>
      }
      className="appointment-requests-card"
    >
      {requests?.slice(0, 4).map((req) => (
        <div key={req.id} className="appointment-item">
          <div className="appointment-left">
            <Avatar src={req.patient.avatar} size={40}>
              {req.patient.name?.charAt(0)}
            </Avatar>

            <div className="appointment-info">
              <div className="appointment-name">{req.patient.name}</div>

              <div className="appointment-meta">
                <span>
                  <CalendarOutlined /> {req.date}
                </span>

                <span>
                  <ClockCircleOutlined /> {req.time}
                </span>
              </div>
            </div>
          </div>

          <Tag className="appointment-tag">{req.doctor.specialty}</Tag>

          <div className="appointment-actions">
            <Button
              shape="circle"
              icon={<CloseOutlined />}
              size="small"
              className="reject-btn"
              title={t("common.reject")}
            />

            <Button
              shape="circle"
              icon={<CheckOutlined />}
              size="small"
              className="approve-btn"
              title={t("common.approve")}
            />
          </div>
        </div>
      ))}
    </Card>
  );
};

export default AppointmentRequests;
