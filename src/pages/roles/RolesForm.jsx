import { ArrowLeftOutlined, SaveOutlined } from "@ant-design/icons";
import { Button, Card, Checkbox, Col, Form, Input, Row, Skeleton } from "antd";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate, useParams } from "react-router-dom";

import { PermissionsAPI, RolesAPI } from "../../api/endpoints";
import useGet from "../../hooks/useGet";

const RolesForm = () => {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const { id } = useParams();
  const { t } = useTranslation();

  const { data: permissions = [], isLoading } = useGet(
    ["permissions"],
    PermissionsAPI,
  );

  // 🔹 Fetch role (edit mode)
  const { data: roleData } = useGet(["role", id], RolesAPI, {
    enabled: !!id,
  });

  // 🔹 Set form values (EDIT)
  useEffect(() => {
    if (roleData) {
      form.setFieldsValue(roleData?.[0]);
    }
  }, [roleData]);

  const onFinish = (values) => {
    console.log(values);
    navigate(-1);
  };

  return (
    <div className="roles-form-page">
      {/* 🔷 HEADER */}
      <div className="page-header">
        <Button icon={<ArrowLeftOutlined />} onClick={() => navigate(-1)}>
          {t("back")}
        </Button>

        <h2>
          {id ? t("edit") : t("add")} {t("role")}
        </h2>
      </div>

      {/* 🔷 FORM */}
      <Card loading={isLoading}>
        <Form layout="vertical" form={form} onFinish={onFinish}>
          {/* Role Name */}
          <Form.Item
            name="name"
            label={t("role")}
            rules={[{ required: true, message: t("required") }]}
          >
            <Input placeholder="Admin" />
          </Form.Item>

          {/* Permissions */}
          <div className="permissions-grid">
            {isLoading ? (
              <Skeleton active />
            ) : (
              <Row gutter={[16, 16]}>
                {permissions.map((module) => (
                  <Col xs={24} md={12} lg={8} key={module.module}>
                    <Card
                      size="small"
                      title={t(module.module) || module.module}
                      className="permission-card"
                    >
                      <Form.Item name={["permissions", module.module]}>
                        <Checkbox.Group
                          options={module.actions.map((action) => ({
                            label: t(action),
                            value: action,
                          }))}
                        />
                      </Form.Item>
                    </Card>
                  </Col>
                ))}
              </Row>
            )}
          </div>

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

export default RolesForm;
