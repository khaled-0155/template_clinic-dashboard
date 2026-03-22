import { SearchOutlined } from "@ant-design/icons";
import { Input, Space, Table } from "antd";
import { useMemo, useState } from "react";

const DataTable = ({
  columns = [],
  data = [],
  loading = false,
  rowKey = "id",
  actions,

  toolbar = true,
  toolbarProps = {},

  searchable = true,
  pagination = true,
}) => {
  const [searchText, setSearchText] = useState("");

  // 🔹 Toolbar config
  const {
    showSearch = searchable,
    searchPlaceholder = "Search...",
    onSearch,
    leftContent,
    rightContent,
  } = toolbarProps;

  // 🔹 Search logic
  const filteredData = useMemo(() => {
    if (!searchText) return data;

    return data.filter((item) =>
      Object.values(item).some((val) =>
        String(val).toLowerCase().includes(searchText.toLowerCase()),
      ),
    );
  }, [data, searchText]);

  // 🔹 Responsive Columns
  const enhancedColumns = [
    ...columns.map((col) => ({
      ellipsis: true, // 🔥 prevent breaking layout
      ...col,
      responsive: col.responsive || ["xs", "sm", "md", "lg"],
    })),
    ...(actions
      ? [
          {
            title: "Actions",
            key: "actions",
            render: (_, record) => actions(record),
            width: 120,
            responsive: ["sm"], // hide on extra small screens
          },
        ]
      : []),
  ];

  return (
    <div className="data-table">
      {/* 🔷 TOOLBAR */}
      {toolbar && (
        <div className="table-toolbar">
          <div className="left">
            {showSearch && (
              <Input
                prefix={<SearchOutlined />}
                placeholder={searchPlaceholder}
                allowClear
                onChange={(e) => {
                  setSearchText(e.target.value);
                  onSearch?.(e.target.value);
                }}
              />
            )}

            {leftContent && <Space wrap>{leftContent}</Space>}
          </div>

          <div className="right">
            {rightContent && <Space wrap>{rightContent}</Space>}
          </div>
        </div>
      )}

      {/* 🔷 TABLE */}
      <div className="table-wrapper">
        <Table
          columns={enhancedColumns}
          dataSource={filteredData}
          loading={loading}
          rowKey={rowKey}
          pagination={pagination}
          scroll={{ x: "max-content" }}
        />
      </div>
    </div>
  );
};

export default DataTable;
