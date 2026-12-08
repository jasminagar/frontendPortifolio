import './ModificationCard.css';
import { formatCurrency, formatDate } from '../shared/formatters';
import { deleteModification } from '../services/apiRequests';

function ModificationCard({ modification, setModifications, setError }) {
  const handleDeleteModification = async (id) => {
  try {
    await deleteModification(id);

    setModifications(prev =>
      prev.filter(mod => mod.id !== id)
    );
  } catch (error) {
    console.error('Kunne ikke slette modification:', error);
    setError(error.message);
  }
};
  return (
    <article className="modification-card">
      <button onClick={() => handleDeleteModification(modification.id)}>
  Slet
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
