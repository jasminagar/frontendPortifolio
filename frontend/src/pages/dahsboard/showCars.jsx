import { useEffect, useState } from 'react';
import facade from '../../services/apiSecurity';
import { CarList } from '../../components/carList';
import { deleteCar } from '../../services/apiRequests';

function ShowCars({ username }) {
const [cars, setCars] = useState([]);
const [error, setError] = useState('');
const [isLoading, setIsLoading] = useState(false);

const handleDeleteCar = async (id) => {
  try {
    await deleteCar(id);
    setCars(prevCars => prevCars.filter(car => car.id !== id));
  } catch (error) {
    setError(error.message);
    console.error('Kunne ikke slette bil:', error);
  }
};

useEffect(() =>{
  if (!username) return;

  setIsLoading(true);
  setError('');
  facade.fetchData(`/cars/user/${encodeURIComponent(username)}`)
    .then(data => setCars(data))
    .catch(error => {
      setError(error.message);
      console.error('Kunne ikke hente biler:', error);
    })
    .finally(() => setIsLoading(false));
}, [username]);

  return (
    <div>
      <h2>Mine biler</h2>
      {isLoading && <p>Henter biler...</p>}
      {error && <p>{error}</p>}

      {!isLoading && !error && cars.length === 0 && <p>Du har ingen biler endnu.</p>}

      {!isLoading && !error && cars.length > 0 && (
        <CarList cars={cars} onDelete={handleDeleteCar} />
      )}
    </div>
  );
}

export default ShowCars;