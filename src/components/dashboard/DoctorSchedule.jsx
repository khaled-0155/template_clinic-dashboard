import { PlusOutlined, ScheduleOutlined } from "@ant-design/icons";
import { Button, Card, Col, Empty, Row, Tag, theme, Typography } from "antd";
import dayjs from "dayjs";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { DoctorSchedulesAPI } from "../../api/endpoints";
import useGet from "../../hooks/useGet";
import { getWeekdayKey, WEEK_DAYS } from "../../utils/weekDays";
import DoctorScheduleForm from "../common/DoctorScheduleForm";

const { Title, Text } = Typography;

export default function DoctorSchedule() {
  const { t, i18n } = useTranslation();
  const { token } = theme.useToken(); // 🔥 THE KEY

  const [scheduleOpen, setScheduleOpen] = useState(false);
  const isRTL = i18n.dir() === "rtl";

  const { data = [], isLoading } = useGet(
    ["doctor-schedules"],
    DoctorSchedulesAPI,
  );

  const grouped = WEEK_DAYS.reduce((acc, day) => {
    acc[day] = data.filter((s) => s.weekDay === day);
    return acc;
  }, {});

  return (
    <>
      <Card
        className={`schedule-card ${isRTL ? "rtl" : ""}`}
        style={{
          background: token.colorBgContainer,
          border: `1px solid ${token.colorBorder}`,
        }}
        title={
          <div className="card-title enhanced">
            <div className="title-left">
              <div
                className="title-icon"
                style={{
                  background: token.colorPrimaryBg,
                  color: token.colorPrimary,
                }}
              >
                <ScheduleOutlined />
              </div>

              <div className="title-text">
                <span className="title-main" style={{ color: token.colorText }}>
                  {t("doctorDetailsSchedule")}
                </span>

                <span
                  className="title-sub"
                  style={{ color: token.colorTextSecondary }}
                >
                  {t("doctorScheduleSubtitle")}
                </span>
              </div>
            </div>
          </div>
        }
        extra={
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => setScheduleOpen(true)}
          >
            {t("doctorDetailsAddSchedule")}
          </Button>
        }
        bodyStyle={{ paddingTop: 12 }}
      >
        {!isLoading && !data.length ? (
          <Empty description={t("doctorScheduleNoAvailability")} />
        ) : (
          <div className={`doctor-schedule ${isRTL ? "rtl" : ""}`}>
            <Row gutter={[16, 16]}>
              {WEEK_DAYS.map((day) => (
                <Col xs={24} md={12} lg={6} key={day}>
                  <div
                    className="day-column"
                    style={{
                      background: token.colorBgElevated,
                      border: `1px solid ${token.colorBorderSecondary}`,
                      borderRadius: token.borderRadius,
                      padding: 12,
                    }}
                  >
                    <Title
                      level={5}
                      style={{
                        marginBottom: 8,
                        color: token.colorText,
                      }}
                    >
                      {t(getWeekdayKey(day))}
                    </Title>

                    {grouped[day].length === 0 ? (
                      <Text type="secondary">{t("doctorScheduleNoSlots")}</Text>
                    ) : (
                      grouped[day].map((slot) => (
                        <div
                          key={slot.id}
                          className="slot-card"
                          style={{
                            background: token.colorBgContainer,
                            border: `1px solid ${token.colorBorderSecondary}`,
                            borderRadius: token.borderRadiusSM,
                            padding: 10,
                            marginTop: 8,
                          }}
                        >
                          <div
                            className="slot-time"
                            style={{
                              color: token.colorPrimary,
                              fontWeight: 500,
                              marginBottom: 6,
                            }}
                          >
                            {dayjs(slot.startTime).format("HH:mm")} -{" "}
                            {dayjs(slot.endTime).format("HH:mm")}
                          </div>

                          <div className="slot-branch">
                            <Text strong>{slot.branch?.name}</Text>
                            <br />
                            <Text type="secondary">{slot.branch?.address}</Text>
                          </div>

                          <Tag
                            color={slot.isActive ? "blue" : "default"}
                            style={{ marginTop: 6 }}
                          >
                            {slot.isActive
                              ? t("doctorScheduleActive")
                              : t("doctorScheduleInactive")}
                          </Tag>
                        </div>
                      ))
                    )}
                  </div>
                </Col>
              ))}
            </Row>
          </div>
        )}
      </Card>

      <DoctorScheduleForm
        open={scheduleOpen}
        onClose={() => setScheduleOpen(false)}
      />
    </>
  );
}
