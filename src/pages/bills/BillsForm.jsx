import { ArrowLeftOutlined, SaveOutlined } from "@ant-design/icons";
import {
  Button,
  Card,
  Col,
  DatePicker,
  Form,
  Input,
  InputNumber,
  Row,
  Select,
} from "antd";
import dayjs from "dayjs";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate, useParams } from "react-router-dom";

import { BillsAPI } from "../../api/endpoints";
import useGet from "../../hooks/useGet";

const BillsForm = () => {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const { id } = useParams();
  const { t } = useTranslation();

  // 🔹 Edit mode fetch
  const { data: billData } = useGet(["bill", id], () => BillsAPI.getById(id), {
    enabled: !!id,
  });

  // 🔹 Fill form (edit)
  useEffect(() => {
    if (billData) {
      form.setFieldsValue({
        ...billData,
        date: billData.date ? dayjs(billData.date) : null,
      });
    }
  }, [billData]);

  const onFinish = (values) => {
    const payload = {
      ...values,
      date: values.date?.format("YYYY-MM-DD"),
    };
    navigate("/bills");
    console.log("Bill Payload:", payload);
  };

  return (
    <div className="bills-form-page">
      {/* 🔷 HEADER */}
      <div className="page-header">
        <Button icon={<ArrowLeftOutlined />} onClick={() => navigate(-1)}>
          {t("back")}
        </Button>

        <h2>
          {id ? t("edit") : t("add")} {t("bill")}
        </h2>
      </div>

      {/* 🔷 FORM */}
      <Card>
        <Form
          layout="vertical"
          form={form}
          onFinish={onFinish}
          initialValues={{
            type: "income",
            source: "appointment",
            date: dayjs(),
          }}
        >
          <Row gutter={[16, 16]}>
            {/* Title */}
            <Col xs={24} md={12}>
              <Form.Item
                name="title"
                label={t("title")}
                rules={[{ required: true, message: t("required") }]}
              >
                <Input placeholder="Appointment - John Smith" />
              </Form.Item>
            </Col>

            {/* Type */}
            <Col xs={24} md={12}>
              <Form.Item
                name="type"
                label={t("type")}
                rules={[{ required: true }]}
              >
                <Select
                  options={[
                    { label: t("income"), value: "income" },
                    { label: t("expense"), value: "expense" },
                  ]}
                />
              </Form.Item>
            </Col>

            {/* Source */}
            <Col xs={24} md={12}>
              <Form.Item
                name="source"
                label={t("source")}
                rules={[{ required: true }]}
              >
                <Select
                  options={[
                    { label: t("appointment"), value: "appointment" },
                    { label: t("package"), value: "package" },
                    { label: t("manual"), value: "manual" },
                  ]}
                />
              </Form.Item>
            </Col>

            {/* Amount */}
            <Col xs={24} md={12}>
              <Form.Item
                name="amount"
                label={t("amount")}
                rules={[{ required: true }]}
              >
                <InputNumber style={{ width: "100%" }} min={0} prefix="$" />
              </Form.Item>
            </Col>

            {/* Category */}
            <Col xs={24} md={12}>
              <Form.Item name="category" label={t("category")}>
                <Input placeholder="Consultation / Rent / Supplies" />
              </Form.Item>
            </Col>

            {/* Date */}
            <Col xs={24} md={12}>
              <Form.Item name="date" label={t("date")}>
                <DatePicker style={{ width: "100%" }} />
              </Form.Item>
            </Col>

            {/* Notes */}
            <Col xs={24}>
              <Form.Item name="notes" label={t("notes")}>
                <Input.TextArea rows={3} />
              </Form.Item>
            </Col>
          </Row>

          {/* 🔷 ACTIONS */}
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

export default BillsForm;
