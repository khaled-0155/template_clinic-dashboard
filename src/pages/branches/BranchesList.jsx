import { DeleteOutlined, EditOutlined, PlusOutlined } from "@ant-design/icons";
import { Button, Popconfirm, Tag, Typography } from "antd";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

import DataTable from "../../components/common/DataTable";
import useGet from "../../hooks/useGet";
import { BranchesAPI } from "../../api/endpoints";

const { Text } = Typography;

const BranchesList = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const { data: branches = [], isLoading } = useGet(["branches"], BranchesAPI);

  const columns = [
    {
      title: t("branch"),
      dataIndex: "name",
      key: "name",
      render: (text) => <Text strong>{text}</Text>,
    },
    {
      title: t("city"),
      dataIndex: "city",
      key: "city",
    },
    {
      title: t("manager"),
      dataIndex: "manager",
      key: "manager",
    },
    {
      title: t("status"),
      dataIndex: "status",
      key: "status",
      render: (status) => (
        <Tag color={status === "Active" ? "green" : "red"}>
          {t(status.toLowerCase())}
        </Tag>
      ),
    },
  ];

  const actions = (record) => (
    <div style={{ display: "flex", gap: 8 }}>
      <Button
        icon={<EditOutlined />}
        size="small"
        onClick={() => navigate(`/branches/${record.id}/edit`)}
      />

      <Popconfirm title={t("confirmDelete", { item: t("branch") })}>
        <Button icon={<DeleteOutlined />} size="small" danger />
      </Popconfirm>
    </div>
  );

  return (
    <div className="branches-page">
      {/* HEADER */}
      <div className="page-header">
        <h2>{t("branches")}</h2>

        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => navigate("/branches/create")}
        >
          {t("add")} {t("branch")}
        </Button>
      </div>

      {/* TABLE */}
      <DataTable
        columns={columns}
        data={branches}
        loading={isLoading}
        actions={actions}
        rowKey="id"
        toolbar
        toolbarProps={{
          searchPlaceholder: `${t("search")} ${t("branches")}...`,
        }}
      />
    </div>
  );
};

export default BranchesList;
