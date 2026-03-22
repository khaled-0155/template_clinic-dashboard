import { CalendarOutlined } from "@ant-design/icons";
import { Avatar, Button, Calendar, Card, Select, theme } from "antd";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { AppointmentsAPI } from "../../api/endpoints";
import useGet from "../../hooks/useGet";

const AppointmentsWidget = () => {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const { token } = theme.useToken();

  const getStatusColor = (status, token) => {
    switch (status) {
      case "confirmed":
        return token.colorInfoBg;
      case "cancelled":
        return token.colorErrorBg;
      case "checked":
        return token.colorSuccessBg;
      case "schedule":
        return token.colorFillSecondary;
      default:
        return token.colorFillSecondary;
    }
  };

  const { data: appointments = [] } = useGet(
    ["dashboard-appointments"],
    AppointmentsAPI,
  );

  return (
    <Card
      title={t("appointment.widget.title")}
      extra={
        <Select
          size="small"
          defaultValue="all"
          options={[
            { label: t("appointment.filter.all"), value: "all" },
            { label: t("appointment.filter.consultation"), value: "consult" },
          ]}
        />
      }
      className="appointments-widget"
    >
      {/* Calendar */}
      <Calendar fullscreen={false} />

      {/* Appointments list */}
      <div className="appointments-list">
        {appointments?.slice(0, 2).map((item) => (
          <div
            key={item.id}
            className="appointment-card"
            style={{
              background: getStatusColor(item.status, token),
              border: `1px solid ${token.colorBorderSecondary}`,
            }}
          >
            <div className="appointment-info">
              <div className="appointment-title">
                {item.doctor.specialty} {t("appointment.visit")}
              </div>

              <div className="appointment-date">
                <CalendarOutlined /> {item.date} - {item.time}
              </div>
            </div>

            <Avatar.Group size="small">
              <Avatar src={item.patient.avatar} />
              <Avatar src={item.doctor.avatar} />
            </Avatar.Group>
          </div>
        ))}
      </div>

      <Button
        block
        className="view-appointments-btn"
        onClick={() => navigate("/appointments")}
      >
        {t("appointment.viewAll")}
      </Button>
    </Card>
  );
};

export default AppointmentsWidget;
