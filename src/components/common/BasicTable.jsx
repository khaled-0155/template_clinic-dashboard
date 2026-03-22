import { Card, Empty, Table } from "antd";
import { useTranslation } from "react-i18next";

const BasicTable = ({ title, columns, data = [], loading = false, extra }) => {
  const { t } = useTranslation();

  return (
    <Card title={title} extra={extra} className="basic-table">
      <Table
        columns={columns}
        dataSource={data}
        loading={loading}
        rowKey="id"
        pagination={false}
        locale={{
          emptyText: <Empty description={t("common.no_data")} />,
        }}
        scroll={{ x: "max-content" }}
      />
    </Card>
  );
};

export default BasicTable;
