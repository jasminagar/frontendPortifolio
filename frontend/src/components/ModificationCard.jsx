import './ModificationCard.css';
import { formatCurrency, formatDate } from '../shared/formatters';

function ModificationCard({ modification }) {
  return (
    <article className="modification-card">
      <h3>{modification.name}</h3>
      <p><strong>Kategori:</strong> {modification.category}</p>
      <p><strong>Dato:</strong> {formatDate(modification.date)}</p>
      <p><strong>Pris:</strong> {formatCurrency(modification.cost)}</p>
      <p><strong>Beskrivelse:</strong> {modification.description}</p>
    </article>
  );
}

export default ModificationCard;
