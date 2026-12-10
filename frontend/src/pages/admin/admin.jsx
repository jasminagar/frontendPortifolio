import { useState } from "react";
import { getAllCarsForUser } from '../../services/adminRequest.js';
import { CarList } from '../../components/carList';
import { deleteCar } from '../../services/apiRequests';

function AdminPage() {
  const [username, setUsername] = useState('');
  const [searchedUsername, setSearchedUsername] = useState('');
  const [cars, setCars] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [deleting, setDeleting] = useState(false);

  async function handleSearch(event) {
    event.preventDefault();
    const trimmedUsername = username.trim();
    if (!trimmedUsername) return;

    setSearchedUsername(trimmedUsername);
    setCars([]);
    setError('');
    setLoading(true);

    try {
      const carsForUser = await getAllCarsForUser(trimmedUsername);
      setCars(carsForUser);
    } catch (error) {
      setError(error.message);
      console.error('Kunne ikke hente biler:', error);
    } finally {
      setLoading(false);
    }
  }

  const handleDeleteCar = async (id) => {
    setError('');
    setDeleting(true);
    try {
      await deleteCar(id);
      setCars(prevCars => prevCars.filter(car => car.id !== id));
    } catch (error) {
      setError(error.message);
      console.error('Kunne ikke slette bil:', error);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <main>
      <h1>Admin</h1>
      <form onSubmit={handleSearch}>
        <label htmlFor="admin-username">Brugernavn</label>
        <input
          id="admin-username"
          type="text"
          value={username}
          onChange={event => setUsername(event.target.value)}
          placeholder="Indtast brugernavn"
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Henter biler...' : 'Søg'}
        </button>
      </form>

      {error && <p role="alert">{error}</p>}
      {loading && <p>Henter biler for {searchedUsername}...</p>}
      {!loading && !error && searchedUsername && cars.length === 0 && (
        <p>Der blev ikke fundet biler for {searchedUsername}.</p>
      )}
      {!loading && cars.length > 0 && <CarList cars={cars} onDelete={handleDeleteCar} deleting={deleting}  />}
    </main>
  );
}

export default AdminPage;
