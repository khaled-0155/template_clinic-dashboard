import { Avatar, Card, Select, Tag } from "antd";
import { useTranslation } from "react-i18next";
import { DashboardTransactionsAPI } from "../../api/endpoints";
import useGet from "../../hooks/useGet";

const RecentTransactions = () => {
  const { t } = useTranslation();

  const { data: transactions = [] } = useGet(
    ["transactions"],
    DashboardTransactionsAPI,
  );

  return (
    <Card
      title={t("dashboard.transactions.title")}
      extra={
        <Select
          size="small"
          defaultValue="weekly"
          options={[
            { label: t("common.weekly"), value: "weekly" },
            { label: t("common.monthly"), value: "monthly" },
          ]}
        />
      }
    >
      {transactions?.map((item) => (
        <div key={item.id} className="transaction-item">
          <Avatar className="transaction-icon">
            {item.type === "income" ? "₹" : "💳"}
          </Avatar>

          <div className="transaction-info">
            <div className="title">{t(item.titleKey)}</div>
            <div className="invoice">{item.invoice}</div>
          </div>

          <Tag color={item.type === "income" ? "green" : "red"}>
            {item.amount}
          </Tag>
        </div>
      ))}
    </Card>
  );
};

export default RecentTransactions;
