import { useFruitModel } from "../models/FruitModel";
import FruitForm from "../components/FruitForm";
import FruitTable from "../components/FruitTable";

export default function FruitsPage() {
  const { list, add, remove } = useFruitModel();

  return (
    <div style={{ padding: 24 }}>
      <h2>🍎 水果管理</h2>
      <FruitForm onAdd={add} />
      <FruitTable list={list} onDelete={remove} />
    </div>
  );
}