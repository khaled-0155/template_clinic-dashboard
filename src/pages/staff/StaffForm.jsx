import { ArrowLeftOutlined } from "@ant-design/icons";
import { Button, Card, Col, Form, Input, Row, Select } from "antd";
import dayjs from "dayjs";
import { useNavigate } from "react-router-dom";

import { useTranslation } from "react-i18next";
import { BranchesAPI, RolesAPI } from "../../api/endpoints";
import SingleImageUpload from "../../components/common/SingleImageUpload";
import useGet from "../../hooks/useGet";

const StaffForm = () => {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const { data: rolesData = [] } = useGet(["roles"], RolesAPI);
  const { data: branchesData = [] } = useGet(["branches"], BranchesAPI);

  const onFinish = (values) => {
    console.log("Form Values:", values);
  };

  return (
    <div className="staff-form-page">
      {/* 🔷 Header */}
      <div className="page-header">
        <Button icon={<ArrowLeftOutlined />} onClick={() => navigate(-1)}>
          Back
        </Button>

        <h2>{t("staff.form.title")}</h2>
      </div>

      {/* 🔷 Form Card */}
      <Card>
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          initialValues={{
            status: "Active",
            joinedAt: dayjs(),
          }}
        >
          <Row gutter={[16, 16]}>
            {/* Avatar */}
            <Col xs={24} md={6}>
              <Form.Item label=" ">
                <SingleImageUpload />
              </Form.Item>
            </Col>

            {/* Fields */}
            <Col xs={24} md={18}>
              <Row gutter={[16, 16]}>
                <Col xs={24} md={12}>
                  <Form.Item
                    name="name"
                    label={t("staff.form.name")}
                    rules={[{ required: true }]}
                  >
                    <Input placeholder="John Smith" />
                  </Form.Item>
                </Col>

                <Col xs={24} md={12}>
                  <Form.Item
                    name="email"
                    label={t("staff.form.email")}
                    rules={[{ required: true, type: "email" }]}
                  >
                    <Input placeholder="john@example.com" />
                  </Form.Item>
                </Col>

                <Col xs={24} md={12}>
                  <Form.Item
                    name="role"
                    label={t("staff.form.role")}
                    rules={[{ required: true }]}
                  >
                    <Select
                      options={rolesData.map((r) => ({
                        label: r.name,
                        value: r.name,
                      }))}
                    />
                  </Form.Item>
                </Col>

                <Col xs={24} md={12}>
                  <Form.Item
                    name="branch"
                    label={t("staff.form.branch")}
                    rules={[{ required: true }]}
                  >
                    <Select
                      options={branchesData.map((b) => ({
                        label: b.name,
                        value: b.name,
                      }))}
                    />
                  </Form.Item>
                </Col>

                <Col xs={24} md={12}>
                  <Form.Item name="status" label={t("staff.form.status")}>
                    <Select
                      options={[
                        { label: "Active", value: "Active" },
                        { label: "Inactive", value: "Inactive" },
                      ]}
                    />
                  </Form.Item>
                </Col>
              </Row>
            </Col>
          </Row>

          {/* 🔷 Actions */}
          <div className="form-actions">
            <Button onClick={() => navigate(-1)}>
              {t("staff.form.cancel")}
            </Button>

            <Button type="primary" htmlType="submit">
              {t("staff.form.save")}
            </Button>
          </div>
        </Form>
      </Card>
    </div>
  );
};

export default StaffForm;
