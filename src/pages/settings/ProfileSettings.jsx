import { LockOutlined, SaveOutlined, UploadOutlined } from "@ant-design/icons";
import { Avatar, Button, Card, Col, Form, Input, Row, Upload } from "antd";
import { useTranslation } from "react-i18next";

const ProfileSettings = () => {
  const [form] = Form.useForm();
  const { t } = useTranslation();

  const onFinish = (values) => {
    console.log("Profile Data:", values);
  };

  const onChangePassword = (values) => {
    console.log("Password Change:", values);
  };

  return (
    <div className="profile-settings-page">
      {/* 🔷 BASIC INFO */}
      <Card title={t("basicInformation")}>
        <Form layout="vertical" form={form} onFinish={onFinish}>
          <Row gutter={[16, 16]}>
            {/* Profile Image */}
            <Col xs={24}>
              <Form.Item label={t("profileImage")}>
                <div className="profile-upload">
                  <Avatar size={80} src="https://i.pravatar.cc/150" />
                  <Upload showUploadList={false}>
                    <Button icon={<UploadOutlined />}>{t("upload")}</Button>
                  </Upload>
                </div>
              </Form.Item>
            </Col>

            {/* First Name */}
            <Col xs={24} md={12}>
              <Form.Item
                name="firstName"
                label={t("firstName")}
                rules={[{ required: true }]}
              >
                <Input placeholder="John" />
              </Form.Item>
            </Col>

            {/* Last Name */}
            <Col xs={24} md={12}>
              <Form.Item
                name="lastName"
                label={t("lastName")}
                rules={[{ required: true }]}
              >
                <Input placeholder="Doe" />
              </Form.Item>
            </Col>

            {/* Email */}
            <Col xs={24} md={12}>
              <Form.Item
                name="email"
                label={t("email")}
                rules={[{ required: true, type: "email" }]}
              >
                <Input placeholder="john@example.com" />
              </Form.Item>
            </Col>

            {/* Phone */}
            <Col xs={24} md={12}>
              <Form.Item
                name="phone"
                label={t("phone")}
                rules={[{ required: true }]}
              >
                <Input placeholder="+1 234 567 890" />
              </Form.Item>
            </Col>
          </Row>

          <div className="form-actions">
            <Button type="primary" htmlType="submit" icon={<SaveOutlined />}>
              {t("save")}
            </Button>
          </div>
        </Form>
      </Card>

      {/* 🔷 CHANGE PASSWORD */}
      <Card title={t("changePassword")} style={{ marginTop: 16 }}>
        <Form layout="vertical" onFinish={onChangePassword}>
          <Row gutter={[16, 16]}>
            <Col xs={24} md={8}>
              <Form.Item
                name="currentPassword"
                label={t("currentPassword")}
                rules={[{ required: true }]}
              >
                <Input.Password />
              </Form.Item>
            </Col>

            <Col xs={24} md={8}>
              <Form.Item
                name="newPassword"
                label={t("newPassword")}
                rules={[{ required: true }]}
              >
                <Input.Password />
              </Form.Item>
            </Col>

            <Col xs={24} md={8}>
              <Form.Item
                name="confirmPassword"
                label={t("confirmPassword")}
                dependencies={["newPassword"]}
                rules={[
                  { required: true },
                  ({ getFieldValue }) => ({
                    validator(_, value) {
                      if (!value || getFieldValue("newPassword") === value) {
                        return Promise.resolve();
                      }
                      return Promise.reject(
                        new Error("Passwords do not match"),
                      );
                    },
                  }),
                ]}
              >
                <Input.Password />
              </Form.Item>
            </Col>
          </Row>

          <div className="form-actions">
            <Button type="primary" htmlType="submit" icon={<LockOutlined />}>
              {t("updatePassword")}
            </Button>
          </div>
        </Form>
      </Card>
    </div>
  );
};

export default ProfileSettings;
