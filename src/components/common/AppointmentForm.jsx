// components/dashboard/AppointmentForm.jsx
import { CheckCircleOutlined, CloseCircleOutlined } from "@ant-design/icons";
import {
  Button,
  Card,
  Col,
  DatePicker,
  Drawer,
  Empty,
  Form,
  InputNumber,
  Row,
  Select,
  Space,
  Tag,
  Typography,
  message,
} from "antd";
import dayjs from "dayjs";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import useGet from "../../hooks/useGet";
import {
  DoctorsAPI,
  BranchesAPI,
  PatientsAPI,
  SlotsAPI,
} from "../../api/endpoints";

const { Text } = Typography;

export default function AppointmentForm({ open, onClose, onSubmit }) {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.dir() === "rtl";

  const [form] = Form.useForm();
  const [selectedSlots, setSelectedSlots] = useState([]);

  // 🔥 Template Data (via useGet)
  const { data: doctors = [] } = useGet(["doctors"], DoctorsAPI);
  const { data: branches = [] } = useGet(["branches"], BranchesAPI);
  const { data: patients = [] } = useGet(["patients"], PatientsAPI);

  // Watch values
  const doctorId = Form.useWatch("doctorId", form);
  const branchId = Form.useWatch("branchId", form);
  const date = Form.useWatch("date", form);

  const formattedDate = date ? date.format("YYYY-MM-DD") : null;

  // Slots
  const { data: slotsResp = {}, isLoading: slotsLoading } = useGet(
    ["slots", doctorId, branchId, formattedDate],
    SlotsAPI,
    {
      enabled: !!doctorId && !!branchId && !!formattedDate,
    },
  );

  const slots = slotsResp?.slots || [];

  // Submit
  const handleSubmit = () => {
    if (!selectedSlots.length) {
      message.warning(t("selectSlot"));
      return;
    }

    onSubmit?.({
      ...form.getFieldsValue(),
      slots: selectedSlots,
    });

    form.resetFields();
    setSelectedSlots([]);
    onClose();
  };

  return (
    <Drawer
      title={t("addAppointment")}
      width={640}
      open={open}
      onClose={onClose}
      placement={isRTL ? "left" : "right"}
      destroyOnClose
    >
      <Form layout="vertical" form={form}>
        <Row gutter={16}>
          {/* Branch */}
          <Col xs={24} md={12}>
            <Form.Item
              name="branchId"
              label={t("branch")}
              rules={[{ required: true }]}
            >
              <Select
                options={branches.map((b) => ({
                  label: b.name,
                  value: b.id,
                }))}
              />
            </Form.Item>
          </Col>

          {/* Doctor */}
          <Col xs={24} md={12}>
            <Form.Item
              name="doctorId"
              label={t("doctor")}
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

          {/* Patient */}
          <Col xs={24} md={12}>
            <Form.Item
              name="patientId"
              label={t("patient")}
              rules={[{ required: true }]}
            >
              <Select
                options={patients.map((p) => ({
                  label: p.name,
                  value: p.id,
                }))}
              />
            </Form.Item>
          </Col>

          {/* Price */}
          <Col xs={24} md={12}>
            <Form.Item name="price" label={t("price")}>
              <InputNumber style={{ width: "100%" }} min={0} />
            </Form.Item>
          </Col>

          {/* Date */}
          <Col xs={24}>
            <Form.Item
              name="date"
              label={t("date")}
              rules={[{ required: true }]}
            >
              <DatePicker style={{ width: "100%" }} />
            </Form.Item>
          </Col>
        </Row>

        {/* Slots */}
        <Card
          size="small"
          title={
            <Space>
              <Text strong>{t("slots")}</Text>
              <Text type="secondary">
                {slots.filter((s) => s.status === "AVAILABLE").length}{" "}
                {t("available")}
              </Text>
            </Space>
          }
          style={{ marginTop: 12 }}
        >
          {!doctorId || !branchId || !formattedDate ? (
            <Empty description={t("selectDoctorBranchDate")} />
          ) : slotsLoading ? (
            <div style={{ textAlign: "center", padding: 20 }}>
              {t("loading")}
            </div>
          ) : slots.length === 0 ? (
            <Empty description={t("noSlots")} />
          ) : (
            <Row gutter={[8, 8]}>
              {slots.map((s) => {
                const isAvailable = s.status === "AVAILABLE";
                const isSelected = selectedSlots.some(
                  (slot) => slot.startTime === s.startTime,
                );

                return (
                  <Col xs={12} sm={8} md={6} key={s.startTime}>
                    <Card
                      hoverable={isAvailable}
                      className={isSelected ? "selected-slot" : ""}
                      onClick={() => {
                        if (!isAvailable) return;

                        setSelectedSlots((prev) =>
                          isSelected
                            ? prev.filter(
                                (slot) => slot.startTime !== s.startTime,
                              )
                            : [...prev, s],
                        );
                      }}
                    >
                      <Text strong>{dayjs(s.startTime).format("HH:mm")}</Text>

                      <div style={{ marginTop: 6 }}>
                        <Tag
                          icon={
                            isAvailable ? (
                              <CheckCircleOutlined />
                            ) : (
                              <CloseCircleOutlined />
                            )
                          }
                          color={isAvailable ? "success" : "error"}
                        >
                          {isAvailable ? t("available") : t("booked")}
                        </Tag>
                      </div>
                    </Card>
                  </Col>
                );
              })}
            </Row>
          )}
        </Card>

        {/* Actions */}
        <div className="form-actions">
          <Button onClick={onClose}>{t("cancel")}</Button>
          <Button
            type="primary"
            onClick={handleSubmit}
            disabled={!selectedSlots.length}
          >
            {t("create")}
          </Button>
        </div>
      </Form>
    </Drawer>
  );
}
