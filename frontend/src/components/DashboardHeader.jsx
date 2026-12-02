import './DashboardHeader.css';

function DashboardHeader({ isAdmin, onLogout, onOpenAdmin }) {
  return (
    <header className="dashboard-header">
      <strong>MyGarage</strong>
      <nav aria-label="Dashboard navigation">
        {isAdmin && (
          <button type="button" onClick={onOpenAdmin}>
            Admin
          </button>
        )}
        <button type="button" onClick={onLogout}>
          Log ud
        </button>
      </nav>
    </header>
  );
}

export default DashboardHeader;
