import { Card, Select, Typography } from "antd";
import { useTranslation } from "react-i18next";
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";

const { Text } = Typography;

const COLORS = {
  completed: "#16a34a",
  pending: "#f59e0b",
  cancelled: "#ef4444",
};

const AppointmentStatisticsCard = ({ title, data, period, onPeriodChange }) => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.dir() === "rtl";

  const chartData = [
    { name: "completed", value: data?.completed || 0 },
    { name: "pending", value: data?.pending || 0 },
    { name: "cancelled", value: data?.cancelled || 0 },
  ];

  return (
    <Card
      className={`appointment-stats-card ${isRTL ? "rtl" : ""}`}
      title={t(title)}
      extra={
        <Select
          size="small"
          value={period}
          onChange={onPeriodChange}
          options={[
            { label: t("monthly"), value: "monthly" },
            { label: t("weekly"), value: "weekly" },
            { label: t("daily"), value: "daily" },
          ]}
        />
      }
    >
      {/* Chart */}
      <div className="chart-wrapper">
        <ResponsiveContainer width="100%" height={220}>
          <PieChart>
            <Pie
              data={chartData}
              innerRadius={70}
              outerRadius={90}
              paddingAngle={3}
              dataKey="value"
            >
              {chartData.map((entry) => (
                <Cell key={entry.name} fill={COLORS[entry.name]} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="stats-legend">
        {chartData.map((item) => (
          <div key={item.name} className="legend-item">
            <span className="dot" style={{ background: COLORS[item.name] }} />
            <Text type="secondary">{t(item.name)}</Text>
            <div className="value">{item.value}</div>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default AppointmentStatisticsCard;
