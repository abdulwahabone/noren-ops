import DataTable from '../components/DataTable.jsx';

export default function ShiftsPage() {
  return (
    <section>
      <h1>Shifts</h1>
      <DataTable
        columns={['Staff', 'Role', 'Shift']}
        rows={[
          ['Yuki', 'Floor', '17:00–23:00'],
          ['Ken', 'Kitchen', '16:00–22:00'],
        ]}
      />
    </section>
  );
}
