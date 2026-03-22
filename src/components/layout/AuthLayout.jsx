import { Card, Typography } from "antd";

const { Title, Text } = Typography;

const AuthLayout = ({ title, subtitle, children, logo, background }) => {
  return (
    <div
      className="auth-page"
      style={{ backgroundImage: `url(${background})` }}
    >
      <div className="overlay" />

      <Card className="auth-card">
        {/* Logo */}
        {logo && (
          <div className="logo-wrapper">
            <img src={logo} alt="logo" className="logo" />
          </div>
        )}

        {/* Title */}
        <Title level={3} className="auth-title">
          {title}
        </Title>

        {/* Subtitle */}
        {subtitle && (
          <Text type="secondary" className="auth-subtitle">
            {subtitle}
          </Text>
        )}

        {/* Content */}
        {children}
      </Card>
    </div>
  );
};

export default AuthLayout;
