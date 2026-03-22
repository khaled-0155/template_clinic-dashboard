import { DeleteOutlined, UploadOutlined } from "@ant-design/icons";
import {
  Button,
  Card,
  Col,
  DatePicker,
  Form,
  Input,
  Row,
  Select,
  Upload,
  theme,
} from "antd";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

const { TextArea } = Input;

const DoctorFormPage = () => {
  const { t, i18n } = useTranslation();
  const { token } = theme.useToken();
  const [form] = Form.useForm();
  const navigate = useNavigate();

  const isRTL = i18n.dir() === "rtl";

  // 🔹 Dummy options (translated)
  const departments = [
    { value: "cardiology", label: t("department.cardiology") },
    { value: "orthopedics", label: t("department.orthopedics") },
  ];

  const specializations = [
    { value: "heart", label: t("specialization.heart") },
    { value: "bones", label: t("specialization.bones") },
  ];

  const genders = [
    { value: "male", label: t("gender.male") },
    { value: "female", label: t("gender.female") },
  ];

  const languages = [
    { value: "en", label: t("language.english") },
    { value: "ar", label: t("language.arabic") },
  ];

  const handleSubmit = () => {
    form.validateFields().then((values) => {
      console.log("FORM DATA:", values);
      navigate("/doctors");
    });
  };

  return (
    <div className={`doctor-form-page ${isRTL ? "rtl" : ""}`}>
      <Form layout="vertical" form={form}>
        {/* 🔷 MAIN */}
        <Card
          className="form-card"
          style={{
            background: token.colorBgContainer,
            border: `1px solid ${token.colorBorder}`,
          }}
        >
          {/* IMAGE */}
          <Row gutter={[16, 16]}>
            <Col span={24}>
              <Form.Item label={`${t("doctor.form.profile_image")} *`}>
                <div className="upload-row">
                  <img
                    src="https://i.pravatar.cc/100"
                    alt="avatar"
                    className="avatar"
                  />

                  <div className="actions">
                    <Upload showUploadList={false}>
                      <Button icon={<UploadOutlined />}>
                        {t("doctor.form.change_image")}
                      </Button>
                    </Upload>

                    <Button danger icon={<DeleteOutlined />}>
                      {t("doctor.form.remove_image")}
                    </Button>

                    <p className="hint">{t("doctor.form.image_hint")}</p>
                  </div>
                </div>
              </Form.Item>
            </Col>
          </Row>

          {/* FORM */}
          <Row gutter={[16, 16]}>
            <Col xs={24} md={8}>
              <Form.Item label={t("doctor.form.id")}>
                <Input placeholder="#DR0025" disabled />
              </Form.Item>
            </Col>

            <Col xs={24} md={8}>
              <Form.Item
                label={`${t("doctor.form.first_name")} *`}
                name="firstName"
              >
                <Input />
              </Form.Item>
            </Col>

            <Col xs={24} md={8}>
              <Form.Item
                label={`${t("doctor.form.last_name")} *`}
                name="lastName"
              >
                <Input />
              </Form.Item>
            </Col>

            <Col xs={24} md={8}>
              <Form.Item label={`${t("doctor.form.department")} *`}>
                <Select
                  placeholder={t("common.select")}
                  options={departments}
                />
              </Form.Item>
            </Col>

            <Col xs={24} md={8}>
              <Form.Item label={`${t("doctor.form.specialist")} *`}>
                <Select
                  placeholder={t("common.select")}
                  options={specializations}
                />
              </Form.Item>
            </Col>

            <Col xs={24} md={8}>
              <Form.Item label={`${t("doctor.form.fees")} *`} name="fees">
                <Input />
              </Form.Item>
            </Col>

            <Col xs={24} md={8}>
              <Form.Item label={`${t("doctor.form.phone")} *`} name="phone">
                <Input />
              </Form.Item>
            </Col>

            <Col xs={24} md={8}>
              <Form.Item label={`${t("doctor.form.email")} *`} name="email">
                <Input />
              </Form.Item>
            </Col>

            <Col xs={24} md={8}>
              <Form.Item label={`${t("doctor.form.dob")} *`} name="dob">
                <DatePicker style={{ width: "100%" }} />
              </Form.Item>
            </Col>

            <Col xs={24} md={8}>
              <Form.Item label={`${t("doctor.form.gender")} *`}>
                <Select placeholder={t("common.select")} options={genders} />
              </Form.Item>
            </Col>

            <Col xs={24} md={8}>
              <Form.Item
                label={`${t("doctor.form.registration")} *`}
                name="reg"
              >
                <Input />
              </Form.Item>
            </Col>

            <Col xs={24} md={8}>
              <Form.Item label={`${t("doctor.form.languages")} *`}>
                <Select
                  mode="multiple"
                  placeholder={t("common.select")}
                  options={languages}
                />
              </Form.Item>
            </Col>

            <Col span={24}>
              <Form.Item label={t("doctor.form.about")} name="about">
                <TextArea rows={4} />
              </Form.Item>
            </Col>
          </Row>
        </Card>

        {/* ADDRESS */}
        <Card className="form-card">
          <h3 className="section-title">{t("doctor.form.address_section")}</h3>

          <Row gutter={[16, 16]}>
            <Col span={24}>
              <Form.Item label={`${t("doctor.form.address")} *`}>
                <Input />
              </Form.Item>
            </Col>

            <Col xs={24} md={6}>
              <Select placeholder={t("common.select")} options={departments} />
            </Col>

            <Col xs={24} md={6}>
              <Select placeholder={t("common.select")} options={departments} />
            </Col>

            <Col xs={24} md={6}>
              <Select placeholder={t("common.select")} options={departments} />
            </Col>

            <Col xs={24} md={6}>
              <Input placeholder={t("doctor.form.pin")} />
            </Col>
          </Row>
        </Card>

        {/* ACCOUNT */}
        <Card className="form-card">
          <h3 className="section-title">{t("doctor.form.account_section")}</h3>

          <Row gutter={[16, 16]}>
            <Col xs={24} md={6}>
              <Input placeholder={t("doctor.form.display_name")} />
            </Col>

            <Col xs={24} md={6}>
              <Input placeholder={t("doctor.form.username")} />
            </Col>

            <Col xs={24} md={6}>
              <Input.Password placeholder={t("doctor.form.password")} />
            </Col>

            <Col xs={24} md={6}>
              <Input.Password placeholder={t("doctor.form.confirm_password")} />
            </Col>
          </Row>
        </Card>

        {/* ACTIONS */}
        <div className="form-actions">
          <Button onClick={() => navigate("/doctors")}>
            {t("common.cancel")}
          </Button>

          <Button type="primary" onClick={handleSubmit}>
            {t("common.save_next")}
          </Button>
        </div>
      </Form>
    </div>
  );
};

export default DoctorFormPage;
