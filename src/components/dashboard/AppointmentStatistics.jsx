import { Card, Select, theme } from "antd";
import { useTranslation } from "react-i18next";
import {
  Bar,
  BarChart,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { AppointmentStatisticsAPI } from "../../api/endpoints";
import useGet from "../../hooks/useGet";

const AppointmentStatistics = () => {
  const { t } = useTranslation();
  const { token } = theme.useToken();
  const { data } = useGet(["appointment-statistics"], AppointmentStatisticsAPI);

  const summary = data?.summary || {};
  const chart = data?.chart || [];

  return (
    <Card
      title={t("appointment.statistics")}
      extra={
        <Select
          defaultValue="monthly"
          size="small"
          options={[
            { label: t("common.monthly"), value: "monthly" },
            { label: t("common.weekly"), value: "weekly" },
          ]}
        />
      }
      className="appointment-statistics-card"
    >
      {/* Summary */}
      <div className="appointment-summary">
        <div
          className="summary-card"
          style={{ background: token.colorFillSecondary }}
        >
          <span className="dot blue" />
          <div>{t("appointment.summary.all")}</div>
          <strong>{summary.all}</strong>
        </div>

        <div
          className="summary-card"
          style={{ background: token.colorFillSecondary }}
        >
          <span className="dot red" />
          <div>{t("appointment.summary.cancelled")}</div>
          <strong>{summary.cancelled}</strong>
        </div>

        <div
          className="summary-card"
          style={{ background: token.colorFillSecondary }}
        >
          <span className="dot yellow" />
          <div>{t("appointment.summary.rescheduled")}</div>
          <strong>{summary.reschedule}</strong>
        </div>

        <div
          className="summary-card"
          style={{ background: token.colorFillSecondary }}
        >
          <span className="dot green" />
          <div>{t("appointment.summary.completed")}</div>
          <strong>{summary.completed}</strong>
        </div>
      </div>

      {/* Chart */}
      <div style={{ height: 280 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chart}>
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />

            <Bar
              dataKey="completed"
              stackId="a"
              name={t("appointment.summary.completed")}
              fill="#2ec7c9"
            />

            <Bar
              dataKey="ongoing"
              stackId="a"
              name={t("appointment.summary.ongoing")}
              fill="#3b7ddd"
            />

            <Bar
              dataKey="rescheduled"
              stackId="a"
              name={t("appointment.summary.rescheduled")}
              fill="#6f42c1"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};

export default AppointmentStatistics;
