import {
  CalendarOutlined,
  MailOutlined,
  PhoneOutlined,
} from "@ant-design/icons";
import { Avatar, Button, Card, Tag, theme, Typography } from "antd";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import AppointmentForm from "./AppointmentForm";

const { Title, Text } = Typography;

const ProfileHeaderCard = ({ user, type = "doctor" }) => {
  const { t, i18n } = useTranslation();
  const { token } = theme.useToken();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const isRTL = i18n.dir() === "rtl";
  const isDoctor = type === "doctor";
  const isPatient = type === "patient";

  return (
    <Card
      className={`profile-header ${isRTL ? "rtl" : ""}`}
      style={{
        background: token.colorBgContainer,
        border: `1px solid ${token.colorBorder}`,
      }}
    >
      <div className="profile-header-content">
        {/* 🔷 LEFT */}
        <div className="left">
          <Avatar src={user.avatar} size={90} className="avatar" />

          <div className="info">
            <Title level={4} style={{ marginBottom: 4 }}>
              {user.name}

              {/* 🔹 Doctor Tag */}
              {isDoctor && (
                <Tag color="blue" style={{ marginInlineStart: 8 }}>
                  {user.specialization}
                </Tag>
              )}

              {/* 🔹 Patient Tag */}
              {isPatient && (
                <Tag color="purple" style={{ marginInlineStart: 8 }}>
                  {t("profile.patient")}
                </Tag>
              )}
            </Title>

            {/* 🔹 Subtitle */}
            <Text type="secondary">
              {isDoctor
                ? `${user.degree || "MBBS, M.D."} ${user.specialization}`
                : `${t(`gender.${user.gender}`)} • ${user.age} ${t("profile.years_old")}`}
            </Text>

            {/* 🔹 Extra Info */}
            <div className="clinic">
              {isDoctor && (
                <Text>
                  {t("profile.clinic")} : {user.clinic || "-"}
                </Text>
              )}

              {isPatient && (
                <Text>
                  {t("profile.blood")} : {user.bloodType || "-"}
                </Text>
              )}

              <Tag
                color={
                  user.status === "available" || user.status === "active"
                    ? "green"
                    : "red"
                }
              >
                {t(`status.${user.status}`)}
              </Tag>
            </div>

            {/* 🔹 Contact (Patient only) */}
            {isPatient && (
              <div className="contact">
                <Text>
                  <PhoneOutlined /> {user.phone}
                </Text>
                <br />
                <Text>
                  <MailOutlined /> {user.email}
                </Text>
              </div>
            )}
          </div>
        </div>

        {/* 🔷 RIGHT (Doctor Only) */}

        <div className="right">
          {isDoctor && (
            <>
              {" "}
              <Text type="secondary">{t("profile.consultation")}</Text>
              <Title level={3} style={{ margin: 0 }}>
                ${user.fee || 499}
                <span className="per"> / 30 Min</span>
              </Title>
            </>
          )}
          <Button
            icon={<CalendarOutlined />}
            type="primary"
            size="large"
            onClick={() => setDrawerOpen(true)}
          >
            {t("profile.book")}
          </Button>
        </div>
      </div>

      <AppointmentForm
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onSuccess={() => setDrawerOpen(false)}
      />
    </Card>
  );
};

export default ProfileHeaderCard;
