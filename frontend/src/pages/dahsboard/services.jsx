import { useEffect, useState } from 'react';
import ModificationCard from '../../components/ModificationCard';
import facade from '../../services/apiSecurity';
import { compareDatesDescending, formatCurrency } from '../../shared/formatters';
import './services.css';
import { createModification } from '../../services/apiRequests';
import { fetchCarsForUser } from '../../services/apiRequests';
import { fetchServiceRecordsByUsername } from '../../services/apiRequests';
import { fetchModsForCarByUsername } from '../../services/apiRequests';

const emptyModification = {
  name: '',
  category: '',
  date: '',
  cost: '',
  description: ''
};

function Services({ username }) {
  const [cars, setCars] = useState([]);
  const [serviceRecords, setServiceRecords] = useState([]);
  const [selectedCar, setSelectedCar] = useState(null);
  const [modifications, setModifications] = useState([]);
  const [newModification, setNewModification] = useState(emptyModification);
  const [showModificationForm, setShowModificationForm] = useState(false);
  const [refreshMods, setRefreshMods] = useState(0);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingMods, setLoadingMods] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!username) return;

    const fetchData = async () => {
      setError('');
      setLoading(true);

      try {
        const [userCars, records] = await Promise.all([
          fetchCarsForUser(username),
          fetchServiceRecordsByUsername(username)
        ]);

        setCars(userCars);
        setServiceRecords(records);
        setSelectedCar(null);
      } catch (error) {
        setError(error.message);
        console.error('Kunne ikke hente data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [username]);

  function updateModification(event) {
    const { name, value } = event.target;
    setNewModification(previous => ({ ...previous, [name]: value }));
  }

async function handleCreateModification(event) {
  event.preventDefault();
  setSaving(true);
  setError('');

  try {
    await createModification(selectedCar.id, newModification);

    setNewModification(emptyModification);
    setShowModificationForm(false);
    setRefreshMods(previous => previous + 1);
  } catch (error) {
    setError(error.message);
    console.error('Kunne ikke oprette modification:', error);
  } finally {
    setSaving(false);
  }
}

  useEffect(() => {
    if (!username) return;

    const fetchMods = async () => {
      setLoadingMods(true);
      try {
        const mods = await fetchModsForCarByUsername(username);
        setModifications(mods);
      } catch (error) {
        setError(error.message);
        console.error('Kunne ikke hente modifications:', error);
      } finally {
        setLoadingMods(false);
      }
    };

    fetchMods();
  }, [username, refreshMods]);

  const selectedRecords = serviceRecords
    .filter(record => record.car?.id === selectedCar?.id)
    .sort((a, b) => compareDatesDescending(a.date, b.date));

  const totalCost = selectedRecords.reduce(
    (total, record) => total + Number(record.cost || 0),
    0
  );

  const selectedMods = modifications
    .filter(mod => mod.car?.id === selectedCar?.id)
    .sort((a, b) => compareDatesDescending(a.date, b.date));

  const totalCostForMods = selectedMods.reduce(
    (total, mod) => total + Number(mod.cost || 0),
    0
  );

  return (
    <main className="services-dashboard">
      <h2>Vælg en bil</h2>

      {error && <p role="alert">{error}</p>}
      {!username && <p>Brugernavn ikke tilgængeligt.</p>}
      {loading && <p>Henter biler og servicehistorik...</p>}

      {!loading && !error && cars.length > 0 && (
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

      {selectedCar && !loading && (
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

        <section className="modifications-section">
  <button
    type="button"
    onClick={() => setShowModificationForm(prev => !prev)}
  >
    {showModificationForm ? 'Luk formular' : 'Tilføj modification'}
  </button>

  {showModificationForm && (
    <form onSubmit={handleCreateModification}>

      <label>
        Navn:
        <input
          name="name"
          type="text"
          value={newModification.name}
          onChange={updateModification}
          required
        />
      </label>

      <label>
        Kategori:
        <input
          name="category"
          type="text"
          value={newModification.category}
          onChange={updateModification}
          required
        />
      </label>

      <label>
        Dato:
        <input
          name="date"
          type="date"
          value={newModification.date}
          onChange={updateModification}
          required
        />
      </label>

      <label>
        Pris:
        <input
          name="cost"
          type="number"
          min="0"
          step="0.01"
          value={newModification.cost}
          onChange={updateModification}
          required
        />
      </label>

      <label>
        Beskrivelse:
        <textarea
          name="description"
          value={newModification.description}
          onChange={updateModification}
          required
        />
      </label>

      <button type="submit" disabled={saving}>
        {saving ? 'Gemmer...' : 'Gem modification'}
      </button>
    </form>
  )}

  {loadingMods ? (
    <p>Henter modifikationer...</p>
  ) : selectedMods.length === 0 ? (
    <p>Der er ingen modifikationer for denne bil.</p>
  ) : (
    <div className="service-record-card-list">
      {selectedMods.map(modification => (
        <ModificationCard
          key={modification.id}
          modification={modification}
          setModifications={setModifications}
          setError={setError}
        />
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
