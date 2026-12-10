import { useState } from "react";
import { getAllCarsForUser, getUserByUsername } from '../../services/adminRequest.js';
import { CarList } from '../../components/carList';
import { deleteCar } from '../../services/apiRequests';

function AdminPage() {
  const [username, setUsername] = useState('');
  const [user, setUser] = useState([]);
  const [userSearchUsername, setUserSearchUsername] = useState('');
  const [userLoading, setUserLoading] = useState(false);
  const [userError, setUserError] = useState('');
  const [userSearchCompleted, setUserSearchCompleted] = useState(false);
  const [searchedUsername, setSearchedUsername] = useState('');
  const [cars, setCars] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [deleting, setDeleting] = useState(false);

  async function handleSearchForCarsForUser(event) {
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

  async function handeSearchForUserByUsername(event){
    event.preventDefault();
    const trimmedUsername = userSearchUsername.trim();
    if (!trimmedUsername) return;

    setUser(null);
    setUserError('');
    setUserSearchCompleted(false);
    setUserLoading(true);

    try{
      const userResponse = await getUserByUsername(trimmedUsername);
      setUser(userResponse);
      setUserSearchCompleted(true);
   } catch (error) {
      setUserError(error.message);
      console.error('Kunne ikke hente bruger:', error);
    } finally {
      setUserLoading(false);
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
      <section>
        <h2>Find bruger</h2>
        <form onSubmit={handeSearchForUserByUsername}>
          <label htmlFor="admin-user-username">Brugernavn</label>
          <input
            id="admin-user-username"
            type="text"
            value={userSearchUsername}
            onChange={event => setUserSearchUsername(event.target.value)}
            placeholder="Indtast brugernavn"
            required
          />
          <button type="submit" disabled={userLoading}>
            {userLoading ? 'Henter bruger...' : 'Søg efter bruger'}
          </button>
        </form>
        {userError && <p role="alert">{userError}</p>}
        {userLoading && <p>Henter bruger {userSearchUsername.trim()}...</p>}
        {userSearchCompleted && !userError && (
          <details>
            <summary>Vis JSON-svar</summary>
            <pre>{JSON.stringify(user, null, 2)}</pre>
          </details>
        )}
      </section>

      <section>
      <h2>Find biler for en bruger</h2>
      <form onSubmit={handleSearchForCarsForUser}>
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
      {!loading && cars.length > 0 && (
        <details>
          <summary>Vis biler ({cars.length})</summary>
          <CarList cars={cars} onDelete={handleDeleteCar} deleting={deleting} />
        </details>
      )}
      </section>
    </main>
  );
}

export default AdminPage;
