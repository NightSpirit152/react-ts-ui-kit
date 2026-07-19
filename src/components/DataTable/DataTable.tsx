import { Table } from "antd";
import type { ColumnsType } from "antd/es/table";

export type TDataTableProps<T extends object> = {
  data: T[];
  columns: ColumnsType<T>;
  loading?: boolean;
  rowKey: keyof T | ((record: T) => string);
  pageSize?: number;
  onRowClick?: (record: T) => void;
};

/**
 * Универсальная таблица с пагинацией поверх antd Table.
 * Дженерик T позволяет использовать её с любой сущностью (Product, User, Order и т.д.),
 * сохраняя строгую типизацию колонок и данных.
 */
export const DataTable = <T extends object>({
  data,
  columns,
  loading = false,
  rowKey,
  pageSize = 10,
  onRowClick,
}: TDataTableProps<T>) => {
  return (
    <Table<T>
      dataSource={data}
      columns={columns}
      loading={loading}
      rowKey={rowKey}
      pagination={{ pageSize, showSizeChanger: true }}
      onRow={
        onRowClick
          ? (record) => ({
              onClick: () => onRowClick(record),
              style: { cursor: "pointer" },
            })
          : undefined
      }
    />
  );
};
