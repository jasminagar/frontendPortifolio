const currencyFormatter = new Intl.NumberFormat('da-DK', {
  style: 'currency',
  currency: 'DKK'
});

const numberFormatter = new Intl.NumberFormat('da-DK');

export function formatCurrency(value) {
  return currencyFormatter.format(Number(value));
}

export function formatDate(value) {
  return new Date(`${value}T00:00:00`).toLocaleDateString('da-DK');
}

export function formatMileage(value) {
  return `${numberFormatter.format(Number(value))} km`;
}
