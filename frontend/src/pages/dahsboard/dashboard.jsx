import { Outlet } from 'react-router';
import DashboardHeader from '../../components/DashboardHeader';

export function DashboardLayout({ isAdmin, onLogout, onOpenAdmin }) {
  return (
    <>
      <DashboardHeader
        isAdmin={isAdmin}
        onLogout={onLogout}
        onOpenAdmin={onOpenAdmin}
      />
      <Outlet />
    </>
  );
}

function Dashboard({ onImport, showCars, showServices }) {

  return (
    <div className="dashboard">

      <main>
        <h2>Dashboard</h2>

        <section className="dashboard-cards">
          <div className="card">
            <h3>Mine biler</h3>
            <button onClick={showCars}>Se alle mine biler</button>
          </div>

          <div className="card">
            <h3>Service</h3>
            <button onClick={showServices}>Se service</button>
          </div>

          <div className="card">
  <h3>Tilføj bil</h3>
  <button onClick={onImport}>Tilføj bil</button>
</div>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
