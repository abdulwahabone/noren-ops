import DataTable from '../components/DataTable.jsx';

export default function InventoryPage() {
  return (
    <section>
      <h1>Inventory</h1>
      <DataTable
        columns={['Item', 'On hand', 'Par']}
        rows={[
          ['Daikon', '12 kg', '20 kg'],
          ['Sake (Junmai)', '8 bottles', '15 bottles'],
        ]}
      />
    </section>
  );
}
