import {
  ArrowDownOutlined,
  ArrowUpOutlined,
  PlusOutlined,
} from "@ant-design/icons";
import { Button, Tag, Typography } from "antd";
import dayjs from "dayjs";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

import { DollarOutlined } from "@ant-design/icons";
import { Card, Col, Row, Statistic } from "antd";
import { BillsAPI } from "../../api/endpoints";
import DataTable from "../../components/common/DataTable";
import useGet from "../../hooks/useGet";

const { Text } = Typography;

const BillsList = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const { data: bills = [], isLoading } = useGet(["bills"], BillsAPI);

  const totalIncome = bills
    .filter((b) => b.type === "income")
    .reduce((sum, b) => sum + Number(b.amount || 0), 0);

  const totalExpense = bills
    .filter((b) => b.type === "expense")
    .reduce((sum, b) => sum + Number(b.amount || 0), 0);

  const netProfit = totalIncome - totalExpense;

  const columns = [
    {
      title: t("bills"),
      dataIndex: "title",
      key: "title",
      render: (text) => <Text strong>{text}</Text>,
    },
    {
      title: t("type"),
      dataIndex: "type",
      key: "type",
      render: (type) => (
        <Tag
          color={type === "income" ? "green" : "red"}
          icon={type === "income" ? <ArrowUpOutlined /> : <ArrowDownOutlined />}
        >
          {t(type)}
        </Tag>
      ),
    },
    {
      title: t("source"),
      dataIndex: "source",
      key: "source",
      render: (source) => <Tag>{t(source)}</Tag>,
    },
    {
      title: t("category"),
      dataIndex: "category",
      key: "category",
    },
    {
      title: t("amount"),
      dataIndex: "amount",
      key: "amount",
      render: (amount, record) => (
        <Text
          style={{
            color: record.type === "income" ? "#52c41a" : "#ff4d4f",
            fontWeight: 600,
          }}
        >
          ${amount}
        </Text>
      ),
    },
    {
      title: t("date"),
      dataIndex: "date",
      key: "date",
      render: (date) => dayjs(date).format("DD MMM YYYY"),
    },
  ];

  return (
    <div className="bills-page">
      {/* 🔷 PAGE HEADER */}
      <div className="page-header">
        <div>
          <h2>{t("bills")}</h2>
          <p className="subtitle">{t("billsSubtitle")}</p>
        </div>

        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => navigate("/bills/create")}
        >
          {t("add")} {t("bill")}
        </Button>
      </div>

      <Row gutter={[16, 16]} className="bills-summary">
        <Col xs={24} md={8}>
          <Card>
            <Statistic
              title={t("totalIncome")}
              value={totalIncome}
              prefix={<ArrowUpOutlined />}
              valueStyle={{ color: "#3f8600" }}
            />
          </Card>
        </Col>

        <Col xs={24} md={8}>
          <Card>
            <Statistic
              title={t("totalExpense")}
              value={totalExpense}
              prefix={<ArrowDownOutlined />}
              valueStyle={{ color: "#cf1322" }}
            />
          </Card>
        </Col>

        <Col xs={24} md={8}>
          <Card>
            <Statistic
              title={t("netProfit")}
              value={netProfit}
              prefix={<DollarOutlined />}
              valueStyle={{
                color: netProfit >= 0 ? "#3f8600" : "#cf1322",
              }}
            />
          </Card>
        </Col>
      </Row>

      {/* 🔷 TABLE */}
      <DataTable
        columns={columns}
        data={bills}
        loading={isLoading}
        rowKey="id"
        toolbar
        toolbarProps={{
          searchPlaceholder: `${t("search")} ${t("bills")}...`,
        }}
      />
    </div>
  );
};

export default BillsList;
