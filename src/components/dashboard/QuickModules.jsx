import {
  CalendarOutlined,
  ExperimentOutlined,
  FileDoneOutlined,
  FileTextOutlined,
  TeamOutlined,
  UsergroupAddOutlined,
} from "@ant-design/icons";
import { Card, Col, Row } from "antd";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { DashboardQuickModulesAPI } from "../../api/endpoints";
import useGet from "../../hooks/useGet";

const iconMap = {
  patients: <UsergroupAddOutlined />,
  doctors: <TeamOutlined />,
  labs: <ExperimentOutlined />,
  prescriptions: <FileTextOutlined />,
  visits: <CalendarOutlined />,
  results: <FileDoneOutlined />,
};

const QuickModules = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const { data: modules = [] } = useGet(
    ["dashboard-quick-modules"],
    DashboardQuickModulesAPI,
  );

  return (
    <Row gutter={16} className="quick-modules">
      {modules.map((module) => (
        <Col xs={12} md={8} lg={4} key={module.key}>
          <Card
            hoverable
            className="quick-module-card"
            onClick={() => navigate(module.path)}
          >
            <div
              className="quick-module-icon"
              style={{
                background: module.bg,
                color: module.color,
              }}
            >
              {iconMap[module.icon]}
            </div>

            <div className="quick-module-title">{t(module.labelKey)}</div>
          </Card>
        </Col>
      ))}
    </Row>
  );
};

export default QuickModules;
