import { Avatar, Button, Card, Tag } from "antd";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { DashboardTopPatientsAPI } from "../../api/endpoints";
import useGet from "../../hooks/useGet";

const TopPatients = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const { data: patients = [] } = useGet(
    ["top-patients"],
    DashboardTopPatientsAPI,
  );

  return (
    <Card
      title={t("dashboard.topPatients.title")}
      extra={
        <Button size="small" onClick={() => navigate("/patients")}>
          {t("common.viewAll")}
        </Button>
      }
    >
      {patients.map((p) => (
        <div key={p.id} className="top-patient-item">
          <Avatar src={p.avatar} size={40} />

          <div className="top-patient-info">
            <div className="name">{p.name}</div>
            <div className="paid">
              {t("dashboard.topPatients.totalPaid")} {p.totalPaid}
            </div>
          </div>

          <Tag color="blue">
            {p.appointments} {t("dashboard.topPatients.appointments")}
          </Tag>
        </div>
      ))}
    </Card>
  );
};

export default TopPatients;
