import { TMedicine } from "../types";
import { ColumnsType } from "antd/es/table";
import { TFieldConfig } from "../components/FormModal/types";

export const MEDICINE_MOCK_DATA: TMedicine[] = [
  {
    id: 1,
    name: "Парацетамол 500мг №20",
    manufacturer: "Фармстандарт",
    price: 45.5,
  },
  { id: 2, name: "Ибупрофен 400мг №30", manufacturer: "Нижфарм", price: 89.9 },
  {
    id: 3,
    name: "Аскорбиновая кислота №10",
    manufacturer: "Вифитех",
    price: 32,
  },
];

export const MEDICINE_FIELDS: TFieldConfig[] = [
  { name: "name", label: "Название", type: "text", required: true },
  {
    name: "manufacturer",
    label: "Производитель",
    type: "text",
    required: true,
  },
  { name: "price", label: "Цена", type: "number", required: true },
];

export const MEDICINE_COLUMNS: ColumnsType<TMedicine> = [
  {
    title: "Название",
    dataIndex: "name",
    sorter: (a, b) => a.name.localeCompare(b.name),
  },
  { title: "Производитель", dataIndex: "manufacturer" },
  { title: "Цена, ₽", dataIndex: "price", sorter: (a, b) => a.price - b.price },
];
