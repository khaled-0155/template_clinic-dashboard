import { Card, theme, Typography } from "antd";
import { useTranslation } from "react-i18next";

const { Title } = Typography;

const PageSection = ({ title, children, extra }) => {
  const { t, i18n } = useTranslation();
  const { token } = theme.useToken();

  const isRTL = i18n.dir() === "rtl";

  return (
    <Card
      className={`page-section ${isRTL ? "rtl" : ""}`}
      style={{
        background: token.colorBgContainer,
        border: `1px solid ${token.colorBorder}`,
      }}
      bodyStyle={{ padding: 16 }}
      title={<Title level={5}>{t(title)}</Title>}
      extra={extra}
    >
      {children}
    </Card>
  );
};

export default PageSection;
