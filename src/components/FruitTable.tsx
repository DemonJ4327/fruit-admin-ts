import { Table, Button } from "antd";
import type { Fruit } from "../models/FruitModel";

interface FruitTableProps {
  list: Fruit[];
  onDelete: (id: number) => void;
}

export default function FruitTable({ list, onDelete }: FruitTableProps) {
  const columns = [
    {
      title: "ID",
      dataIndex: "id",
      key: "id",
    },
    {
      title: "水果名称",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "操作",
      key: "action",
      render: (_: any, record: Fruit) => (
        <Button danger size="small" onClick={() => onDelete(record.id)}>
          删除
        </Button>
      ),
    },
  ];

  return (
    <Table
      rowKey="id"
      dataSource={list}
      columns={columns}
      bordered
      pagination={false}
    />
  );
}