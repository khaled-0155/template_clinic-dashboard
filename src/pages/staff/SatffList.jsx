import { DeleteOutlined, EditOutlined, UserOutlined } from "@ant-design/icons";
import { Avatar, Button, Popconfirm, Tag, Typography } from "antd";
import dayjs from "dayjs";

import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { StaffAPI } from "../../api/endpoints";
import DataTable from "../../components/common/DataTable";
import useGet from "../../hooks/useGet";

const { Text } = Typography;

const StaffList = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { data: staffData = [] } = useGet(["staff"], StaffAPI);

  const columns = [
    {
      title: "Staff",
      dataIndex: "name",
      key: "name",
      render: (_, record) => (
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Avatar>{record.name[0]}</Avatar>
          <div>
            <Text strong>{record.name}</Text>
            <br />
            <Text type="secondary" style={{ fontSize: 12 }}>
              {record.email}
            </Text>
          </div>
        </div>
      ),
    },
    {
      title: "Role",
      dataIndex: "role",
      key: "role",
      render: (role) => <Tag color="blue">{role}</Tag>,
    },
    {
      title: "Branch",
      dataIndex: "branch",
      key: "role",
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status) => (
        <Tag color={status === "Active" ? "green" : "red"}>{status}</Tag>
      ),
    },
    {
      title: "Joined At",
      dataIndex: "joinedAt",
      key: "joinedAt",
      render: (date) => dayjs(date).format("DD MMM YYYY"),
    },
  ];

  const actions = (record) => (
    <div style={{ display: "flex", gap: 8 }}>
      <Button
        icon={<EditOutlined />}
        size="small"
        onClick={() => navigate(`/staff/${record.id}/edit`)}
      />

      <Popconfirm
        title={t("confirmDelete")}
        onConfirm={() => console.log(record.id)}
      >
        <Button icon={<DeleteOutlined />} size="small" danger />
      </Popconfirm>
    </div>
  );

  return (
    <div className="staff-page">
      <DataTable
        columns={columns}
        data={staffData}
        actions={actions}
        rowKey="id"
        toolbar
        toolbarProps={{
          searchPlaceholder: "Search staff...",
          rightContent: (
            <Button
              onClick={() => navigate("/staff/create")}
              type="primary"
              icon={<UserOutlined />}
            >
              {t("addStaff")}
            </Button>
          ),
        }}
      />
    </div>
  );
};

export default StaffList;
