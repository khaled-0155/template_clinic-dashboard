import {
  AppstoreOutlined,
  BarsOutlined,
  DeleteOutlined,
  EditOutlined,
  FilterOutlined,
  GiftOutlined,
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

import { PatientsAPI } from "../../api/endpoints"; // 🔥 changed
import AssignPackageModal from "../../components/common/AssignPackageModal";
import DataTable from "../../components/common/DataTable";
import UserCard from "../../components/common/UserCard";
import useGet from "../../hooks/useGet";

const PatientsPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [view, setView] = useState("table");
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [openAssign, setOpenAssign] = useState(null);

  const { data: patients = [], isLoading } = useGet(["patients"], PatientsAPI);

  const goToEdit = (id) => {
    navigate(`/patients/${id}/edit`);
  };

  // 🔹 COLUMNS
  const columns = [
    {
      title: t("table.name"),
      dataIndex: "name",
      render: (_, record) => (
        <Link className="user-cell clickable" to={`/patients/${record.id}`}>
          <Avatar src={record.avatar} size={40} />
          <div>
            <div className="name">{record.name}</div>
            <div className="sub">{record.email}</div>
          </div>
        </Link>
      ),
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
      title: t("table.gender"),
      dataIndex: "gender",
      render: (gender) => t(`gender.${gender}`),
    },
    {
      title: t("table.age"),
      dataIndex: "age",
    },
    {
      title: t("table.status"),
      dataIndex: "status",
      render: (status) => (
        <Tag color={status === "active" ? "green" : "red"}>
          {t(`status.${status}`)}
        </Tag>
      ),
    },
  ];

  // 🔹 ACTION MENU
  const getActionMenu = (record) => ({
    items: [
      {
        key: "assign",
        icon: <GiftOutlined />,
        label: t("packages_assign"),
        onClick: () => {
          setSelectedPatient(record);
          setOpenAssign(true);
        },
      },
      {
        key: "edit",
        icon: <EditOutlined />,
        label: t("actions_edit"),
        onClick: () => goToEdit(record.id),
      },
      {
        key: "delete",
        icon: <DeleteOutlined />,
        danger: true,
        label: t("actions_delete"),
        onClick: () => console.log("delete", record.id),
      },
    ],
  });

  return (
    <div className="doctors-page">
      {/* 🔷 HEADER */}
      <div className="page-header">
        <h2>
          {t("patients.title")}{" "}
          <span className="count">
            {t("patients.total")} : {patients.length}
          </span>
        </h2>

        <Space>
          <Button>{t("patients.export")}</Button>

          <Segmented
            value={view}
            onChange={setView}
            options={[
              { value: "table", icon: <BarsOutlined /> },
              { value: "cards", icon: <AppstoreOutlined /> },
            ]}
          />

          <Button
            onClick={() => navigate("/patients/create")}
            type="primary"
            icon={<PlusOutlined />}
          >
            {t("patients.new")}
          </Button>
        </Space>
      </div>

      {/* 🔷 CONTENT */}
      {view === "table" ? (
        <DataTable
          columns={columns}
          data={patients}
          loading={isLoading}
          actions={(record) => (
            <Dropdown menu={getActionMenu(record)} trigger={["click"]}>
              <Button icon={<MoreOutlined />} />
            </Dropdown>
          )}
          toolbar
          toolbarProps={{
            searchPlaceholder: t("patients.search"),

            leftContent: (
              <Button icon={<FilterOutlined />}>{t("patients.filters")}</Button>
            ),

            rightContent: <Button>{t("patients.sort_recent")}</Button>,
          }}
        />
      ) : (
        <Row gutter={[16, 16]}>
          {patients.map((patient) => (
            <Col xs={24} sm={12} md={8} lg={6} key={patient.id}>
              <UserCard type="patient" user={patient} />
            </Col>
          ))}
        </Row>
      )}

      <AssignPackageModal
        open={openAssign}
        onClose={() => setOpenAssign(false)}
        defaultPatientId={selectedPatient?.id}
      />
    </div>
  );
};

export default PatientsPage;
