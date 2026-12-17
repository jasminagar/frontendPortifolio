import { useState } from "react";
import {
  deleteUser,
  getAllCarsForUser,
  getUserByUsername,
  updateUserRoles,
} from '../../services/adminRequest.js';
import { CarList } from '../../components/carList';
import UserCard from '../../components/UserCard.jsx';
import { deleteCar } from '../../services/apiRequests';

function AdminPage() {
  const [username, setUsername] = useState('');
  const [user, setUser] = useState(null);
  const [userSearchUsername, setUserSearchUsername] = useState('');
  const [userLoading, setUserLoading] = useState(false);
  const [userError, setUserError] = useState('');
  const [searchedUsername, setSearchedUsername] = useState('');
  const [cars, setCars] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [updatingRole, setUpdatingRole] = useState(false);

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
    setUserLoading(true);

    try{
      const userResponse = await getUserByUsername(trimmedUsername);
      setUser(userResponse);
   } catch (error) {
      setUserError(error.message);
      console.error('Kunne ikke hente bruger:', error);
    } finally {
      setUserLoading(false);
    }
  }

  async function handleUpdateUserRole(username, roles){
    setUserError('');
    setUpdatingRole(true);
    try{
      await updateUserRoles(username, roles);
      setUser(currentUser => currentUser
        ? { ...currentUser, rolesAsStrings: roles }
        : currentUser);
    } catch (error) {
      setUserError(error.message);
      console.error('Kunne ikke opdatere brugerens roller:', error);
    } finally {
      setUpdatingRole(false);
    }
  }

  async function handleDeleteCar(id) {
    setError('');
    setDeleting(true);
    try {
      await deleteCar(id);
      setCars(previousCars => previousCars.filter(car => car.id !== id));
    } catch (error) {
      setError(error.message);
      console.error('Kunne ikke slette bil:', error);
    } finally {
      setDeleting(false);
    }
  };

  async function handleDeleteUser(username){
    setUserError('');
    setDeleting(true);
    try{
      await deleteUser(username);
      setUser(null);
   } catch (error) {
      setUserError(error.message);
      console.error('Kunne ikke slette bruger:', error);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <main>
      <h1>Admin</h1>
      <section>
  <h2>Find bruger</h2>

  <details>
    <form onSubmit={handeSearchForUserByUsername}>
      <input
        value={userSearchUsername}
        onChange={event => setUserSearchUsername(event.target.value)}
        placeholder="Brugernavn"
        required
      />
      <button type="submit" disabled={userLoading}>
        {userLoading ? 'Henter...' : 'Søg'}
      </button>
    </form>

    {userError && <p role="alert">{userError}</p>}
    {userLoading && <p>Henter bruger...</p>}
    {user && (
      <UserCard
        user={user}
        onDelete={handleDeleteUser}
        deleting={deleting}
        onUpdateRoles={handleUpdateUserRole}
        updatingRole={updatingRole}
      />
    )}
  </details>
</section>

   <section>
  <h2>Find biler for en bruger</h2>

  <details>
    <form onSubmit={handleSearchForCarsForUser}>
      <input
        value={username}
        onChange={event => setUsername(event.target.value)}
        placeholder="Brugernavn"
        required
      />
      <button type="submit" disabled={loading}>
        {loading ? 'Henter...' : 'Søg'}
      </button>
    </form>

    {error && <p role="alert">{error}</p>}
    {loading && <p>Henter biler for {searchedUsername}...</p>}

    {!loading && !error && cars.length > 0 && (
      <details>
        <summary>Vis biler ({cars.length})</summary>
        <CarList
          cars={cars}
          onDelete={handleDeleteCar}
          deleting={deleting}
        />
      </details>
    )}
  </details>
</section>
    </main>
  );
}

export default AdminPage;
