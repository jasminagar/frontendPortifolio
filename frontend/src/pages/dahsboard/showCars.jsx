import { useEffect, useState } from 'react';
import facade from '../../services/apiSecurity';
import { CarList } from '../../components/carList';
import { deleteCar } from '../../services/apiRequests';

function ShowCars({ username }) {
const [cars, setCars] = useState([]);
const [error, setError] = useState('');
const [loading, setLoading] = useState(false);
const [deleting, setDeleting] = useState(false);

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

useEffect(() =>{
  if (!username) return;

  setLoading(true);
  setError('');
  facade.fetchData(`/cars/user/${encodeURIComponent(username)}`)
    .then(data => setCars(data))
    .catch(error => {
      setError(error.message);
      console.error('Kunne ikke hente biler:', error);
    })
    .finally(() => setLoading(false));
}, [username]);

  return (
    <div>
      <h2>Mine biler</h2>
      {loading && <p>Henter biler...</p>}
      {error && <p>{error}</p>}

      {!loading && !error && cars.length === 0 && <p>Du har ingen biler endnu.</p>}

      {!loading && !error && cars.length > 0 && (
        <CarList cars={cars} onDelete={handleDeleteCar} deleting={deleting} />
      )}
    </div>
  );
}

export default ShowCars;
