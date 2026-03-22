import { DeleteOutlined, PlusOutlined } from "@ant-design/icons";
import {
  Button,
  Col,
  Drawer,
  Empty,
  Form,
  List,
  Popconfirm,
  Row,
  Select,
  Spin,
  TimePicker,
} from "antd";
import dayjs from "dayjs";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import {
  BranchesAPI,
  DoctorSchedulesAPI,
  DoctorsAPI,
} from "../../api/endpoints";
import useGet from "../../hooks/useGet";
import { WEEK_DAYS, getWeekdayKey } from "../../utils/weekDays";

const SLOT_OPTIONS = [5, 10, 15, 20, 30, 45, 60];

export default function DoctorScheduleForm({
  open,
  onClose,
  onSubmit,
  onDelete,
}) {
  const [form] = Form.useForm();
  const { t, i18n } = useTranslation();
  const isRTL = i18n.dir() === "rtl";

  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [selectedBranch, setSelectedBranch] = useState(null);

  // 🔥 Data from template APIs
  const { data: doctors = [] } = useGet(["doctors"], DoctorsAPI);
  const { data: branches = [] } = useGet(["branches"], BranchesAPI);

  const { data: schedules = [], isLoading } = useGet(
    ["schedules", selectedDoctor, selectedBranch],
    DoctorSchedulesAPI,
    {
      enabled: !!selectedDoctor || !!selectedBranch,
    },
  );

  useEffect(() => {
    if (open) {
      form.resetFields();
    }
  }, [open]);

  // Submit
  const onFinish = (values) => {
    const payload = {
      ...values,
      startTime: values.startTime.format("HH:mm"),
      endTime: values.endTime.format("HH:mm"),
    };

    onSubmit?.(payload);
    form.resetFields();
  };

  return (
    <Drawer
      title={t("doctorScheduleManage")}
      open={open}
      onClose={onClose}
      width={600}
      destroyOnClose
      placement={isRTL ? "left" : "right"}
    >
      <Spin spinning={isLoading}>
        <Form layout="vertical" form={form} onFinish={onFinish}>
          <Row gutter={[16, 16]}>
            {/* Doctor */}
            <Col xs={24} md={12}>
              <Form.Item
                name="doctorId"
                label={t("doctor")}
                rules={[{ required: true }]}
              >
                <Select
                  onChange={setSelectedDoctor}
                  options={doctors.map((d) => ({
                    label: d.name,
                    value: d.id,
                  }))}
                />
              </Form.Item>
            </Col>

            {/* Branch */}
            <Col xs={24} md={12}>
              <Form.Item
                name="branchId"
                label={t("branch")}
                rules={[{ required: true }]}
              >
                <Select
                  onChange={setSelectedBranch}
                  options={branches.map((b) => ({
                    label: b.name,
                    value: b.id,
                  }))}
                />
              </Form.Item>
            </Col>

            {/* Weekday */}
            <Col xs={24} md={6}>
              <Form.Item
                name="weekDay"
                label={t("weekday")}
                rules={[{ required: true }]}
              >
                <Select>
                  {WEEK_DAYS.map((d) => (
                    <Select.Option key={d} value={d}>
                      {t(getWeekdayKey(d))}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>

            {/* Start */}
            <Col xs={12} md={6}>
              <Form.Item
                name="startTime"
                label={t("start")}
                rules={[{ required: true }]}
              >
                <TimePicker style={{ width: "100%" }} format="HH:mm" />
              </Form.Item>
            </Col>

            {/* End */}
            <Col xs={12} md={6}>
              <Form.Item
                name="endTime"
                label={t("end")}
                dependencies={["startTime"]}
                rules={[
                  { required: true },
                  ({ getFieldValue }) => ({
                    validator(_, value) {
                      const start = getFieldValue("startTime");
                      if (!start || !value) return Promise.resolve();
                      return value.isAfter(start)
                        ? Promise.resolve()
                        : Promise.reject(new Error(t("endAfterStart")));
                    },
                  }),
                ]}
              >
                <TimePicker style={{ width: "100%" }} format="HH:mm" />
              </Form.Item>
            </Col>

            {/* Slot Duration */}
            <Col xs={24} md={6}>
              <Form.Item
                name="slotMinutes"
                label={t("slotDuration")}
                initialValue={30}
              >
                <Select>
                  {SLOT_OPTIONS.map((m) => (
                    <Select.Option key={m} value={m}>
                      {m} {t("minutes")}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>

            {/* Add */}
            <Col xs={24}>
              <Button
                type="primary"
                icon={<PlusOutlined />}
                htmlType="submit"
                block
              >
                {t("add")}
              </Button>
            </Col>
          </Row>
        </Form>

        {/* Schedule List */}
        <div className="schedule-list">
          {!selectedDoctor && !selectedBranch ? (
            <Empty description={t("selectDoctorBranch")} />
          ) : schedules.length === 0 ? (
            <Empty description={t("noSchedules")} />
          ) : (
            <List
              dataSource={schedules}
              renderItem={(item) => (
                <List.Item
                  actions={[
                    <Popconfirm
                      title={t("deleteConfirm")}
                      onConfirm={() => onDelete?.(item.id)}
                    >
                      <Button type="link" danger icon={<DeleteOutlined />} />
                    </Popconfirm>,
                  ]}
                >
                  <List.Item.Meta
                    title={`${t(getWeekdayKey(item.weekDay))} — 
                      ${dayjs(item.startTime).format("HH:mm")} - 
                      ${dayjs(item.endTime).format("HH:mm")}`}
                    description={
                      <>
                        👨‍⚕️ {item.doctor?.name}
                        <br />
                        🏥 {item.branch?.name}
                      </>
                    }
                  />
                </List.Item>
              )}
            />
          )}
        </div>
      </Spin>
    </Drawer>
  );
}
