import DataTable from '../components/DataTable.jsx';

export default function ReservationsPage() {
  return (
    <section>
      <h1>Reservations</h1>
      <DataTable
        columns={['Time', 'Party', 'Table', 'Status']}
        rows={[
          ['18:30', 'Tanaka (4)', 'T12', 'Seated'],
          ['19:00', 'Sato (2)', 'T04', 'Confirmed'],
        ]}
      />
    </section>
  );
}
