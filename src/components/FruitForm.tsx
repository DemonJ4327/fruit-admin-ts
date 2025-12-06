import { useState } from "react";
import { Input, Button, Space } from "antd";

interface FruitFormProps {
  onAdd: (name: string) => void;
}

export default function FruitForm({ onAdd }: FruitFormProps) {
  const [value, setValue] = useState("");

  const handleAdd = () => {
    const name = value.trim();
    if (!name) return;
    onAdd(name);
    setValue("");
  };

  return (
    <Space style={{ marginBottom: 16 }}>
      <Input
        placeholder="请输入水果名称"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        style={{ width: 200 }}
      />
      <Button type="primary" onClick={handleAdd}>
        添加水果
      </Button>
    </Space>
  );
}