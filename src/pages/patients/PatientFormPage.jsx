import { Button, Card, Col, DatePicker, Form, Input, Row, Select } from "antd";
import dayjs from "dayjs";
import { useTranslation } from "react-i18next";

import { useNavigate } from "react-router-dom";
import { DoctorsAPI } from "../../api/endpoints";
import SingleImageUpload from "../../components/common/SingleImageUpload";
import useGet from "../../hooks/useGet";

const PatientForm = ({ initialValues = {}, onSubmit }) => {
  const { t } = useTranslation();
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const { data: doctors } = useGet(["doctors"], DoctorsAPI);

  const handleFinish = (values) => {
    const formatted = {
      ...values,
      dob: values.dob?.format("YYYY-MM-DD"),
    };
    onSubmit?.(formatted);
    console.log("Submitted:", formatted);
  };

  return (
    <Card className="patient-form">
      <Form
        form={form}
        layout="vertical"
        initialValues={{
          status: "active",
          ...initialValues,
          dob: initialValues?.dob ? dayjs(initialValues.dob) : null,
        }}
        onFinish={handleFinish}
      >
        {/* 🔷 PATIENT INFO */}
        <h3>{t("patient.form.section_info")}</h3>

        <Row gutter={16}>
          <Col span={24}>
            <Form.Item label={t("patient.form.profile_image")}>
              <SingleImageUpload />
            </Form.Item>
          </Col>

          <Col xs={24} md={12}>
            <Form.Item
              name="firstName"
              label={t("patient.form.first_name")}
              rules={[{ required: true }]}
            >
              <Input />
            </Form.Item>
          </Col>

          <Col xs={24} md={12}>
            <Form.Item
              name="lastName"
              label={t("patient.form.last_name")}
              rules={[{ required: true }]}
            >
              <Input />
            </Form.Item>
          </Col>

          <Col xs={24} md={12}>
            <Form.Item
              name="phone"
              label={t("patient.form.phone")}
              rules={[{ required: true }]}
            >
              <Input />
            </Form.Item>
          </Col>

          <Col xs={24} md={12}>
            <Form.Item
              name="email"
              label={t("patient.form.email")}
              rules={[{ required: true, type: "email" }]}
            >
              <Input />
            </Form.Item>
          </Col>

          <Col xs={24} md={12}>
            <Form.Item
              name="doctorId"
              label={t("patient.form.primary_doctor")}
              rules={[{ required: true }]}
            >
              <Select
                options={doctors.map((d) => ({
                  label: d.name,
                  value: d.id,
                }))}
              />
            </Form.Item>
          </Col>

          <Col xs={24} md={12}>
            <Form.Item
              name="dob"
              label={t("patient.form.dob")}
              rules={[{ required: true }]}
            >
              <DatePicker style={{ width: "100%" }} />
            </Form.Item>
          </Col>

          <Col xs={24} md={12}>
            <Form.Item
              name="gender"
              label={t("patient.form.gender")}
              rules={[{ required: true }]}
            >
              <Select
                options={[
                  { label: t("gender.male"), value: "male" },
                  { label: t("gender.female"), value: "female" },
                ]}
              />
            </Form.Item>
          </Col>

          <Col xs={24} md={12}>
            <Form.Item
              name="bloodType"
              label={t("patient.form.blood_group")}
              rules={[{ required: true }]}
            >
              <Select
                options={["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"].map(
                  (b) => ({ label: b, value: b }),
                )}
              />
            </Form.Item>
          </Col>

          <Col xs={24} md={12}>
            <Form.Item
              name="status"
              label={t("patient.form.status")}
              rules={[{ required: true }]}
            >
              <Select
                options={[
                  { label: t("status.active"), value: "active" },
                  { label: t("status.inactive"), value: "inactive" },
                ]}
              />
            </Form.Item>
          </Col>
        </Row>

        {/* 🔷 ADDRESS */}
        <h3>{t("patient.form.section_address")}</h3>

        <Row gutter={16}>
          <Col xs={24} md={12}>
            <Form.Item
              name="address1"
              label={t("patient.form.address1")}
              rules={[{ required: true }]}
            >
              <Input />
            </Form.Item>
          </Col>

          <Col xs={24} md={12}>
            <Form.Item name="address2" label={t("patient.form.address2")}>
              <Input />
            </Form.Item>
          </Col>

          <Col xs={24} md={12}>
            <Form.Item
              name="country"
              label={t("patient.form.country")}
              rules={[{ required: true }]}
            >
              <Select
                options={[
                  { label: "Egypt", value: "egypt" },
                  { label: "USA", value: "usa" },
                ]}
              />
            </Form.Item>
          </Col>

          <Col xs={24} md={12}>
            <Form.Item
              name="state"
              label={t("patient.form.state")}
              rules={[{ required: true }]}
            >
              <Input />
            </Form.Item>
          </Col>

          <Col xs={24} md={12}>
            <Form.Item
              name="city"
              label={t("patient.form.city")}
              rules={[{ required: true }]}
            >
              <Input />
            </Form.Item>
          </Col>

          <Col xs={24} md={12}>
            <Form.Item
              name="pincode"
              label={t("patient.form.pincode")}
              rules={[{ required: true }]}
            >
              <Input />
            </Form.Item>
          </Col>
        </Row>

        {/* 🔷 ACTIONS */}
        <div className="form-actions">
          <Button onClick={() => navigate(-1)}>{t("common.cancel")}</Button>
          <Button type="primary" htmlType="submit">
            {t("patient.form.submit")}
          </Button>
        </div>
      </Form>
    </Card>
  );
};

export default PatientForm;
