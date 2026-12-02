import { useEffect, useState } from 'react';
import ServiceRecordCard from '../../components/ServiceRecordCard';
import ModificationCard from '../../components/ModificationCard';
import facade from '../../services/apiFacade';
import { formatCurrency } from '../../shared/formatters';
import './services.css';

function Services({ username }) {
  const [cars, setCars] = useState([]);
  const [serviceRecords, setServiceRecords] = useState([]);
  const [selectedCar, setSelectedCar] = useState(null);
  const [modifications, setModifications] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!username) return;

    const fetchData = async () => {
      setError('');

      try {
        const [userCars, records, mods] = await Promise.all([
          facade.fetchData(`/cars/user/${encodeURIComponent(username)}`),
          facade.fetchData(`/service-records/service-records/${encodeURIComponent(username)}`),
          facade.fetchData(`/modifications/car/${encodeURIComponent(username)}`)
        ]);

        setCars(userCars);
        setServiceRecords(records);
        setModifications(mods);
        setSelectedCar(null);
      } catch (error) {
        setError(error.message);
        console.error('Kunne ikke hente data:', error);
      }
    };
    fetchData();
  }, [username]);

  const selectedRecords = serviceRecords
    .filter(record => record.car?.id === selectedCar?.id)
    .sort((a, b) => b.date.localeCompare(a.date));

  const totalCost = selectedRecords.reduce(
    (total, record) => total + Number(record.cost || 0),
    0
  );

  const selectedMods = modifications
    .filter(mod => mod.car?.id === selectedCar?.id)
    .sort((a, b) => b.date.localeCompare(a.date));

  const totalCostForMods = selectedMods.reduce(
    (total, mod) => total + Number(mod.cost || 0),
    0
  );

  return (
    <main className="services-dashboard">
      <h1>MyGarage – Dashboard</h1>
      <h2>Vælg en bil</h2>

      {error && <p role="alert">{error}</p>}
      {!username && <p>Brugernavn ikke tilgængeligt.</p>}

      {!error && username && cars.length === 0 && (
        <p>Du har ingen biler endnu.</p>
      )}

      {!error && cars.length > 0 && (
        <section className="service-car-list" aria-label="Dine biler">
          {cars.map(car => (
            <button
              key={car.id}
              type="button"
              className={`service-car-option${selectedCar?.id === car.id ? ' selected' : ''}`}
              onClick={() => setSelectedCar(car)}
              aria-pressed={selectedCar?.id === car.id}
            >
              <strong>{car.brand} {car.model}</strong>
              <span>{car.registrationNumber}</span>
            </button>
          ))}
        </section>
      )}

      {selectedCar && (
        <div className="selected-car-dashboard">
          <h2 className="selected-car-heading">
            {selectedCar.brand} {selectedCar.model} — {selectedCar.registrationNumber}
          </h2>

          <section className="service-summary" aria-label="Bilens oversigt">
            <div className="service-summary-item">
              <span>Samlede udgifter</span>
              <strong>{formatCurrency(totalCost)}</strong>
            </div>

            <div className="service-summary-item">
              <span>Modifications</span>
              <strong>{formatCurrency(totalCostForMods)}</strong>
            </div>
          </section>

          <section className="service-records-section">
            <h2>Seneste service- og synsregistreringer</h2>

            {selectedRecords.length === 0 ? (
              <p>Der er ingen service- eller synsregistreringer for denne bil.</p>
            ) : (
              <div className="service-record-card-list">
                {selectedRecords.map(record => (
                  <ServiceRecordCard key={record.id} record={record} />
                ))}
              </div>
            )}
          </section>

          <section className="modifications-section">
            <h2>Seneste modifikationer</h2>
            {selectedMods.length === 0 ? (
              <p>Der er ingen modifikationer for denne bil.</p>
            ) : (
              <div className="service-record-card-list">
                {selectedMods.map(modification => (
                  <ModificationCard key={modification.id} modification={modification} />
                ))}
              </div>
            )}
          </section>
        </div>
      )}
    </main>
  );
}

export default Services;
