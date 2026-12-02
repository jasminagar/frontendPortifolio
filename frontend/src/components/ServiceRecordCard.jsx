import './ServiceRecordCard.css';
import { formatCurrency, formatDate, formatMileage } from '../shared/formatters';

function ServiceRecordCard({ record }) {
  return (
    <article className="service-record-card">
      <h3>{record.type}</h3>
      <p><strong>Dato:</strong> {formatDate(record.date)}</p>
      <p><strong>Kilometerstand:</strong> {formatMileage(record.mileage)}</p>
      <p><strong>Pris:</strong> {formatCurrency(record.cost)}</p>
      <p><strong>Beskrivelse:</strong> {record.description}</p>
    </article>
  );
}

export default ServiceRecordCard;
