import { ArrowLeftOutlined, SaveOutlined } from "@ant-design/icons";
import { Button, Card, Col, Form, Input, Row, Select } from "antd";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate, useParams } from "react-router-dom";

import { BranchesAPI } from "../../api/endpoints";
import useGet from "../../hooks/useGet";

const BranchesForm = () => {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const { id } = useParams();
  const { t } = useTranslation();

  const { data: branchData } = useGet(
    ["branch", id],
    () => BranchesAPI.getById(id),
    { enabled: !!id },
  );

  useEffect(() => {
    if (branchData) {
      form.setFieldsValue(branchData);
    }
  }, [branchData]);

  const onFinish = (values) => {
    console.log("Branch Payload:", values);
  };

  return (
    <div className="branches-form-page">
      {/* HEADER */}
      <div className="page-header">
        <Button icon={<ArrowLeftOutlined />} onClick={() => navigate(-1)}>
          {t("back")}
        </Button>

        <h2>
          {id ? t("edit") : t("add")} {t("branch")}
        </h2>
      </div>

      <Card>
        <Form layout="vertical" form={form} onFinish={onFinish}>
          <Row gutter={[16, 16]}>
            {/* Name */}
            <Col xs={24} md={12}>
              <Form.Item
                name="name"
                label={t("branchName")}
                rules={[{ required: true, message: t("required") }]}
              >
                <Input placeholder="Main Clinic - New York" />
              </Form.Item>
            </Col>

            {/* City */}
            <Col xs={24} md={12}>
              <Form.Item name="city" label={t("city")}>
                <Input placeholder="New York" />
              </Form.Item>
            </Col>

            {/* Manager */}
            <Col xs={24} md={12}>
              <Form.Item name="manager" label={t("manager")}>
                <Input placeholder="John Smith" />
              </Form.Item>
            </Col>

            {/* Status */}
            <Col xs={24} md={12}>
              <Form.Item name="status" label={t("status")}>
                <Select
                  options={[
                    { label: t("active"), value: "Active" },
                    { label: t("inactive"), value: "Inactive" },
                  ]}
                />
              </Form.Item>
            </Col>
          </Row>

          {/* ACTIONS */}
          <div className="form-actions">
            <Button onClick={() => navigate(-1)}>{t("cancel")}</Button>

            <Button type="primary" htmlType="submit" icon={<SaveOutlined />}>
              {t("save")}
            </Button>
          </div>
        </Form>
      </Card>
    </div>
  );
};

export default BranchesForm;
