import './ModificationCard.css';
import { formatCurrency, formatDate } from '../shared/formatters';
import { deleteModification } from '../services/apiRequests';
import { useState } from 'react';

function ModificationCard({ modification, setModifications, setError }) {
  const [loading, setLoading] = useState(false);
  const handleDeleteModification = async (id) => {
  setLoading(true);
  setError('');
  try {
    await deleteModification(id);

    //Hvis den nye state afhænger af den tidligere værdi, er det bedst at bruge en funktion.
    setModifications(previousMod =>
      previousMod.filter(mod => mod.id !== id)
    );
  } catch (error) {
    console.error('Kunne ikke slette modification:', error);
    setError(error.message);
  } finally {
    setLoading(false);
  }
};
  return (
    <article className="modification-card">
      <button type="button" disabled={loading} onClick={() => handleDeleteModification(modification.id)}>
  {loading ? 'Sletter...' : 'Slet'}
</button>
      <h3>{modification.name}</h3>
      <p><strong>Kategori:</strong> {modification.category}</p>
      <p><strong>Dato:</strong> {formatDate(modification.date)}</p>
      <p><strong>Pris:</strong> {formatCurrency(modification.cost)}</p>
      <p><strong>Beskrivelse:</strong> {modification.description}</p>
    </article>
  );
}

export default ModificationCard;
