import { render, screen } from '@testing-library/react';
import { DataTable } from '../components/DataTable/DataTable';

interface Row {
  id: number;
  name: string;
}

describe('DataTable', () => {
  const columns = [{ title: 'Название', dataIndex: 'name' }];
  const data: Row[] = [
    { id: 1, name: 'Парацетамол' },
    { id: 2, name: 'Ибупрофен' },
  ];

  it('рендерит переданные строки данных', () => {
    render(<DataTable<Row> data={data} columns={columns} rowKey="id" />);

    expect(screen.getByText('Парацетамол')).toBeInTheDocument();
    expect(screen.getByText('Ибупрофен')).toBeInTheDocument();
  });

  it('показывает индикатор загрузки', () => {
    render(<DataTable<Row> data={[]} columns={columns} rowKey="id" loading />);

    expect(document.querySelector('.ant-spin')).toBeInTheDocument();
  });
});
