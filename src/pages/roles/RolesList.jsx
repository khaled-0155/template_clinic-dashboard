import { DeleteOutlined, EditOutlined } from "@ant-design/icons";
import { Button, Popconfirm, Tag, Typography } from "antd";
import { useNavigate } from "react-router-dom";

import { useTranslation } from "react-i18next";
import { RolesAPI } from "../../api/endpoints";
import DataTable from "../../components/common/DataTable";
import useGet from "../../hooks/useGet";

const { Text } = Typography;

const RolesList = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const { data: roles = [], isLoading } = useGet(["roles"], RolesAPI);

  const columns = [
    {
      title: t("role"),
      dataIndex: "name",
      key: "name",
      render: (text) => <Text strong>{text}</Text>,
    },
    {
      title: t("permissions"),
      dataIndex: "permissions",
      key: "permissions",
      render: (permissions) => {
        return Object.keys(permissions).map((module) => (
          <Tag key={module}>
            {module} ({permissions[module].length})
          </Tag>
        ));
      },
    },
  ];

  const actions = (record) => (
    <div style={{ display: "flex", gap: 8 }}>
      <Button
        icon={<EditOutlined />}
        size="small"
        onClick={() => navigate(`/roles/${record.id}/edit`)}
      />

      <Popconfirm title="Delete role?">
        <Button icon={<DeleteOutlined />} size="small" danger />
      </Popconfirm>
    </div>
  );

  return (
    <DataTable
      columns={columns}
      data={roles}
      rowKey="id"
      actions={actions}
      toolbar
      toolbarProps={{
        searchPlaceholder: `${t("search")} ${t("roles")}...`,
        rightContent: (
          <Button type="primary" onClick={() => navigate("/roles/create")}>
            {t("add")} {t("role")}
          </Button>
        ),
      }}
    />
  );
};

export default RolesList;
