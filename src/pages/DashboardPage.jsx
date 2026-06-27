import DataTable from '../components/DataTable.jsx';

export default function DashboardPage() {
  return (
    <section>
      <h1>Dashboard</h1>
      <p>Covers, turns, and low-stock alerts for tonight's service.</p>
      <DataTable
        columns={['Metric', 'Tonight', '7-day avg']}
        rows={[
          ['Covers booked', '86', '74'],
          ['Table turns', '2.1', '1.9'],
          ['Low stock items', '3', '5'],
        ]}
      />
    </section>
  );
}
