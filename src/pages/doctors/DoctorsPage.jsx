import {
  AppstoreOutlined,
  BarsOutlined,
  FilterOutlined,
  MoreOutlined,
  PlusOutlined,
} from "@ant-design/icons";
import {
  Avatar,
  Button,
  Col,
  Dropdown,
  Row,
  Segmented,
  Space,
  Tag,
} from "antd";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useNavigate } from "react-router-dom";
import { DoctorsAPI } from "../../api/endpoints";
import DataTable from "../../components/common/DataTable";
import UserCard from "../../components/common/UserCard";
import useGet from "../../hooks/useGet";

const DoctorsPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [view, setView] = useState("table");

  const { data: doctors = [], isLoading } = useGet(["doctors"], DoctorsAPI);

  const goToEdit = (id) => {
    navigate(`/doctors/${id}/edit`);
  };

  // 🔹 COLUMNS
  const columns = [
    {
      title: t("table.name_designation"),
      dataIndex: "name",
      render: (_, record) => (
        <Link className="user-cell clickable" to={`/doctors/${record.id}`}>
          <Avatar src={record.avatar} size={40} />
          <div>
            <div className="name">{record.name}</div>
            <div className="sub">{record.specialization}</div>
          </div>
        </Link>
      ),
    },
    {
      title: t("table.department"),
      dataIndex: "specialization",
    },
    {
      title: t("table.phone"),
      dataIndex: "phone",
    },
    {
      title: t("table.email"),
      dataIndex: "email",
    },
    {
      title: t("table.fees"),
      dataIndex: "fee",
      render: (fee) => `$${fee}`,
    },
    {
      title: t("table.status"),
      dataIndex: "status",
      render: (status) => (
        <Tag color={status === "available" ? "green" : "red"}>
          {t(`status.${status}`)}
        </Tag>
      ),
    },
  ];

  // 🔹 ACTION MENU (dynamic per record)
  const getActionMenu = (record) => ({
    items: [
      {
        key: "edit",
        label: t("actions.edit"),
        onClick: () => goToEdit(record.id),
      },
      {
        key: "delete",
        label: t("actions.delete"),
        danger: true,
        // add delete logic later
      },
    ],
  });

  return (
    <div className="doctors-page">
      {/* 🔷 HEADER */}
      <div className="page-header">
        <h2>
          {t("doctors.title")}{" "}
          <span className="count">
            {t("doctors.total")} : {doctors.length}
          </span>
        </h2>

        <Space>
          <Button>{t("doctors.export")}</Button>

          <Segmented
            value={view}
            onChange={setView}
            options={[
              { value: "table", icon: <BarsOutlined /> },
              { value: "cards", icon: <AppstoreOutlined /> },
            ]}
          />

          <Button
            onClick={() => navigate("/doctors/create")}
            type="primary"
            icon={<PlusOutlined />}
          >
            {t("doctors.new")}
          </Button>
        </Space>
      </div>

      {/* 🔷 CONTENT */}
      {view === "table" ? (
        <DataTable
          columns={columns}
          data={doctors}
          loading={isLoading}
          actions={(record) => (
            <Dropdown menu={getActionMenu(record)} trigger={["click"]}>
              <Button icon={<MoreOutlined />} />
            </Dropdown>
          )}
          toolbar
          toolbarProps={{
            searchPlaceholder: t("doctors.search"),

            leftContent: (
              <Button icon={<FilterOutlined />}>{t("doctors.filters")}</Button>
            ),

            rightContent: <Button>{t("doctors.sort_recent")}</Button>,
          }}
        />
      ) : (
        <Row gutter={[16, 16]}>
          {doctors.map((doc) => (
            <Col xs={24} sm={12} md={8} lg={6} key={doc.id}>
              <UserCard user={doc} />
            </Col>
          ))}
        </Row>
      )}
    </div>
  );
};

export default DoctorsPage;
