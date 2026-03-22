import { Card, Tag } from "antd";
import { useTranslation } from "react-i18next";
import { Line, LineChart, ResponsiveContainer, Tooltip } from "recharts";

const StatCard = ({
  title,
  value,
  icon,
  color = "#4f46e5",
  percent,
  trend = "up",
  data = [],
}) => {
  const { i18n } = useTranslation();
  const isRTL = i18n.dir() === "rtl";

  const tagColor =
    trend === "up" ? "green" : trend === "down" ? "red" : "default";

  return (
    <Card className="stat-card" bordered>
      <div className={`stat-card-top ${isRTL ? "rtl" : ""}`}>
        <div className="stat-left">
          <div className="stat-icon" style={{ background: color }}>
            {icon}
          </div>

          <div>
            <div className="stat-title">{title}</div>
            <div className="stat-value">{value ?? 0}</div>
          </div>
        </div>

        {percent && <Tag color={tagColor}>{percent}</Tag>}
      </div>

      {data?.length > 0 && (
        <div className="stat-chart">
          <ResponsiveContainer width="100%" height={50}>
            <LineChart data={data}>
              <Tooltip
                contentStyle={{
                  borderRadius: 8,
                  border: "none",
                }}
                cursor={{ stroke: "transparent" }}
              />
              <Line
                type="monotone"
                dataKey="value"
                stroke={color}
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </Card>
  );
};

export default StatCard;
