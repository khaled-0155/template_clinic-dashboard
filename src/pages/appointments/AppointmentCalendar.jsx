import { CalendarOutlined } from "@ant-design/icons";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import FullCalendar from "@fullcalendar/react";
import timeGridPlugin from "@fullcalendar/timegrid";
import {
  Avatar,
  Badge,
  Button,
  Popover,
  Skeleton,
  Space,
  Typography,
} from "antd";
import dayjs from "dayjs";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";

import { AppointmentsAPI } from "../../api/endpoints";
import AppointmentDetailsDrawer from "../../components/common/AppointmentDetailsDrawer";
import AppointmentForm from "../../components/common/AppointmentForm";
import useGet from "../../hooks/useGet";

const { Title } = Typography;

const AppointmentCalendar = () => {
  const { t } = useTranslation();

  const [selected, setSelected] = useState(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [formOpen, setFormOpen] = useState(false);

  const { data: appointments, isLoading } = useGet(
    ["appointment"],
    AppointmentsAPI,
  );
  const safeAppointments = appointments || [];

  // 🔹 Group by date
  const grouped = useMemo(() => {
    const map = {};
    safeAppointments.forEach((appt) => {
      const key = dayjs(appt.datetime).format("YYYY-MM-DD");
      if (!map[key]) map[key] = [];
      map[key].push(appt);
    });
    return map;
  }, [safeAppointments]);

  const events = useMemo(() => {
    return safeAppointments.map((appt) => ({
      id: appt.id,
      title: appt.patient.name,
      start: appt.datetime,
      extendedProps: appt,
    }));
  }, [safeAppointments]);
  // 🔥 Day Cell UI
  const renderDayCell = (arg) => {
    const dateKey = dayjs(arg.date).format("YYYY-MM-DD");
    const dayAppointments = grouped[dateKey] || [];

    if (!dayAppointments.length) return null;

    const visible = dayAppointments.slice(0, 3);
    const extra = dayAppointments.length - 3;

    return (
      <div style={{ marginTop: 4 }}>
        <Space size={2}>
          {visible.map((appt) => (
            <Avatar
              key={appt.id}
              src={appt.patient.avatar}
              size={22}
              style={{ cursor: "pointer" }}
              onClick={(e) => {
                e.stopPropagation();
                setSelected(appt);
                setDetailsOpen(true);
              }}
            />
          ))}

          {extra > 0 && (
            <Popover
              trigger="click"
              content={
                <div style={{ minWidth: 220 }}>
                  {dayAppointments.map((appt) => (
                    <div
                      key={appt.id}
                      style={{ padding: "6px 0", cursor: "pointer" }}
                      onClick={() => {
                        setSelected(appt);
                        setDetailsOpen(true);
                      }}
                    >
                      <Space>
                        <Avatar src={appt.patient.avatar} size={24} />
                        <div>
                          <div>{appt.patient.name}</div>
                          <small>
                            {dayjs(appt.datetime).format("hh:mm A")}
                          </small>
                        </div>
                      </Space>
                    </div>
                  ))}
                </div>
              }
            >
              <Badge count={`+${extra}`} />
            </Popover>
          )}
        </Space>
      </div>
    );
  };

  return (
    <div className="page-container">
      {/* 🔥 HEADER (ALWAYS VISIBLE) */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 16,
        }}
      >
        <Title level={4} style={{ margin: 0 }}>
          {t("appointments.title")}
        </Title>

        <Button
          type="primary"
          icon={<CalendarOutlined />}
          onClick={() => setFormOpen(true)}
        >
          {t("appointments.new")}
        </Button>
      </div>

      {/* 🔥 CONTENT */}
      {isLoading ? (
        <Skeleton active />
      ) : (
        <FullCalendar
          plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
          initialView="dayGridMonth"
          headerToolbar={{
            left: "prev,next today",
            center: "title",
            right: "dayGridMonth,timeGridWeek,timeGridDay",
          }}
          events={events}
          dayCellContent={(arg) => (
            <>
              <div>{arg.dayNumberText}</div>
              {renderDayCell(arg)}
            </>
          )}
          eventClick={(info) => {
            setSelected(info.event.extendedProps);
            setDetailsOpen(true);
          }}
          height="80vh"
        />
      )}

      {/* 🔥 DRAWERS */}
      <AppointmentDetailsDrawer
        open={detailsOpen}
        onClose={() => setDetailsOpen(false)}
        appointment={selected}
      />

      <AppointmentForm
        open={formOpen}
        onClose={() => setFormOpen(false)}
        onSuccess={() => setFormOpen(false)}
      />
    </div>
  );
};

export default AppointmentCalendar;
