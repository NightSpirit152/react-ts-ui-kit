import { useMemo, useState } from "react";
import { Button, Space, Typography } from "antd";
import { DataTable } from "./components/DataTable/DataTable";
import { FormModal } from "./components/FormModal/FormModal";
import { SearchInput } from "./components/SearchInput/SearchInput";
import { TMedicine } from "./types";
import {
  MEDICINE_COLUMNS,
  MEDICINE_FIELDS,
  MEDICINE_MOCK_DATA,
} from "./constants";

function App() {
  const [medicines, setMedicines] = useState<TMedicine[]>(MEDICINE_MOCK_DATA);
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);

  const filtered = useMemo(
    () =>
      medicines.filter((m) =>
        m.name.toLowerCase().includes(search.toLowerCase()),
      ),
    [medicines, search],
  );

  const handleAdd = (values: Omit<TMedicine, "id">) => {
    setMedicines((prev) => [...prev, { ...values, id: prev.length + 1 }]);
    setModalOpen(false);
  };

  return (
    <div style={{ maxWidth: 800, margin: "0 auto", padding: 24 }}>
      <Typography.Title level={3}>React TS UI Kit — демо</Typography.Title>
      <Space style={{ marginBottom: 16 }} wrap>
        <SearchInput onSearch={setSearch} placeholder="Поиск по названию" />
        <Button type="primary" onClick={() => setModalOpen(true)}>
          Добавить медикамент
        </Button>
      </Space>

      <DataTable<TMedicine>
        data={filtered}
        columns={MEDICINE_COLUMNS}
        rowKey="id"
        pageSize={5}
      />

      <FormModal<Omit<TMedicine, "id">>
        open={modalOpen}
        title="Новый медикамент"
        fields={MEDICINE_FIELDS}
        onSubmit={handleAdd}
        onCancel={() => setModalOpen(false)}
      />
    </div>
  );
}

export default App;
