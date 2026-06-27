import { NavLink, Outlet } from 'react-router-dom';

export default function AppShell() {
  return (
    <div className="app-shell">
      <aside className="side-nav">
        <NavLink to="/dashboard">Dashboard</NavLink>
        <NavLink to="/reservations">Reservations</NavLink>
        <NavLink to="/inventory">Inventory</NavLink>
        <NavLink to="/shifts">Shifts</NavLink>
        <NavLink to="/settings">Settings</NavLink>
      </aside>
      <main className="app-main">
        <Outlet />
      </main>
    </div>
  );
}
