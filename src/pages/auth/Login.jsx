import { LockOutlined, MailOutlined } from "@ant-design/icons";
import { Button, Form, Input } from "antd";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

import AuthLayout from "../../components/layout/AuthLayout";
import { useLogin } from "../../hooks/useAuth";

const Login = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const loginMutation = useLogin();

  const onFinish = (values) => {
    loginMutation.mutate(values, {
      onSuccess: () => {
        navigate("/"); // redirect after login
      },
    });
  };

  return (
    <AuthLayout
      title={t("login")}
      subtitle={t("authSubtitle")}
      logo="/logo.png"
      background="/images/common/auth-bg.jpg"
    >
      <Form layout="vertical" onFinish={onFinish}>
        {/* Email */}
        <Form.Item
          label={t("email")}
          name="email"
          rules={[
            { required: true, message: t("email_required") },
            { type: "email", message: t("invalid_email") },
          ]}
        >
          <Input prefix={<MailOutlined />} size="large" />
        </Form.Item>

        {/* Password */}
        <Form.Item
          label={t("password")}
          name="password"
          rules={[{ required: true, message: t("password_required") }]}
        >
          <Input.Password prefix={<LockOutlined />} size="large" />
        </Form.Item>

        {/* Forgot Password */}
        <div className="auth-actions">
          <Button type="link" onClick={() => navigate("/forgot-password")}>
            {t("forgot_password")}
          </Button>
        </div>

        {/* Submit */}
        <Button
          type="primary"
          htmlType="submit"
          size="large"
          block
          loading={loginMutation.isPending}
        >
          {t("login")}
        </Button>
      </Form>
    </AuthLayout>
  );
};

export default Login;
