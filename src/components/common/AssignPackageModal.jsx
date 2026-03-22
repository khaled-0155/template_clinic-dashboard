import {
  Button,
  Col,
  DatePicker,
  Form,
  Input,
  InputNumber,
  message,
  Modal,
  Row,
  Select,
} from "antd";
import dayjs from "dayjs";
import { useState } from "react";
import { useTranslation } from "react-i18next";

import { PackagesAPI, PatientsAPI } from "../../api/endpoints";
import useGet from "../../hooks/useGet";

const { TextArea } = Input;

const AssignPackageModal = ({ open, onClose, defaultPatientId }) => {
  const { t } = useTranslation();
  const [form] = Form.useForm();
  const [submitting, setSubmitting] = useState(false);

  // 🔹 Flat translation helper
  const T = {
    assign: t("packages_assign"),
    patient: t("packages_patient"),
    package: t("packages_package"),
    sessions: t("packages_sessions"),
    startDate: t("packages_start_date"),
    discount: t("packages_discount"),
    notes: t("packages_notes"),
    selectPatient: t("packages_select_patient"),
    selectPackage: t("packages_select_package"),
    success: t("packages_assigned_success"),
    error: t("common_error"),
    cancel: t("actions_cancel"),
    submit: t("actions_assign"),
  };

  // ✅ Fetch Patients
  const { data: patients = [], isLoading: loadingPatients } = useGet(
    ["patients"],
    PatientsAPI,
  );

  // ✅ Fetch Packages
  const { data: packages = [], isLoading: loadingPackages } = useGet(
    ["packages"],
    PackagesAPI,
  );

  // ✅ Submit
  const handleFinish = async (values) => {
    try {
      setSubmitting(true);

      const payload = {
        ...values,
        startDate: values.startDate?.toISOString(),
      };

      console.log("Payload:", payload);

      // 🔥 API call here

      message.success(T.success);

      form.resetFields();
      onClose?.();
    } catch (error) {
      console.error(error);
      message.error(T.error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      title={T.assign}
      open={open}
      onCancel={onClose}
      footer={null}
      width={600}
      destroyOnClose
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleFinish}
        initialValues={{
          patientId: defaultPatientId,
          startDate: dayjs(),
          sessions: 1,
        }}
      >
        <Row gutter={[16, 16]}>
          {/* Patient */}
          <Col span={24}>
            <Form.Item
              name="patientId"
              label={T.patient}
              rules={[{ required: true }]}
            >
              <Select
                disabled={!!defaultPatientId}
                loading={loadingPatients}
                showSearch
                placeholder={T.selectPatient}
                optionFilterProp="label"
                options={patients.map((p) => ({
                  label: p.name,
                  value: p.id,
                }))}
              />
            </Form.Item>
          </Col>

          {/* Package */}
          <Col span={24}>
            <Form.Item
              name="packageId"
              label={T.package}
              rules={[{ required: true }]}
            >
              <Select
                loading={loadingPackages}
                placeholder={T.selectPackage}
                optionFilterProp="label"
                options={packages.map((pkg) => ({
                  label: (
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                      }}
                    >
                      <span>{pkg.name}</span>
                      <span style={{ opacity: 0.6 }}>
                        {pkg.sessions} {T.sessions}
                      </span>
                    </div>
                  ),
                  value: pkg.id,
                }))}
                onChange={(value) => {
                  const pkg = packages.find((p) => p.id === value);
                  if (pkg) {
                    form.setFieldsValue({ sessions: pkg.sessions });
                  }
                }}
              />
            </Form.Item>
          </Col>

          {/* Start Date */}
          <Col span={12}>
            <Form.Item
              name="startDate"
              label={T.startDate}
              rules={[{ required: true }]}
            >
              <DatePicker
                style={{ width: "100%" }}
                disabledDate={(current) =>
                  current && current < dayjs().startOf("day")
                }
              />
            </Form.Item>
          </Col>

          {/* Sessions */}
          <Col span={12}>
            <Form.Item
              name="sessions"
              label={T.sessions}
              rules={[{ required: true }]}
            >
              <InputNumber min={1} style={{ width: "100%" }} />
            </Form.Item>
          </Col>

          {/* Discount */}
          <Col span={12}>
            <Form.Item name="discount" label={T.discount}>
              <InputNumber min={0} addonAfter="%" style={{ width: "100%" }} />
            </Form.Item>
          </Col>

          {/* Notes */}
          <Col span={24}>
            <Form.Item name="notes" label={T.notes}>
              <TextArea rows={3} />
            </Form.Item>
          </Col>
        </Row>

        {/* Actions */}
        <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
          <Button onClick={onClose}>{T.cancel}</Button>

          <Button type="primary" htmlType="submit" loading={submitting}>
            {T.submit}
          </Button>
        </div>
      </Form>
    </Modal>
  );
};

export default AssignPackageModal;
