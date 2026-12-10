import CarCard from '../../components/CarCard';

import { useState } from 'react';
import { importCar } from '../../services/import';

function Import() {
  const [registrationNumber, setRegistrationNumber] = useState('');
  const [message, setMessage] = useState('');
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleImport(e) {
    e.preventDefault();
    setMessage('');
    setCar(null);
    setLoading(true);

    try {

      const data = await importCar(registrationNumber);

      setCar(data);
      setMessage('Bilen blev importeret!');
      setRegistrationNumber('');
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h1>Importer bil</h1>

      <form onSubmit={handleImport}>
       <input
  type="text"
  placeholder="Indtast registreringsnummer"
  value={registrationNumber}
  onChange={e => setRegistrationNumber(e.target.value.toUpperCase().replace(/\s/g, ''))}
  required
/>

        <button type="submit" disabled={loading}>
          {loading ? 'Importer bil...' : 'Importer bil'}
        </button>
      </form>

      <p>{message}</p>

      {car && (
        <div>
          <h3>Importeret bil</h3>
           <CarCard car={car} />
        </div>
      )}
    </div>
  );
}

export default Import;
