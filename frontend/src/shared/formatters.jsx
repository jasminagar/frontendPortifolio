const currencyFormatter = new Intl.NumberFormat('da-DK', {
  style: 'currency',
  currency: 'DKK'
});

const numberFormatter = new Intl.NumberFormat('da-DK');

export function formatCurrency(value) {
  return currencyFormatter.format(Number(value));
}

function parseLocalDate(value) {
  if (Array.isArray(value)) {
    const [year, month, day] = value;
    return new Date(year, month - 1, day);
  }

  return new Date(value);
}

export function formatDate(value) {
  return parseLocalDate(value).toLocaleDateString('da-DK');
}

export function compareDatesDescending(firstDate, secondDate) {
  return parseLocalDate(secondDate).getTime() - parseLocalDate(firstDate).getTime();
}

export function formatMileage(value) {
  return `${numberFormatter.format(Number(value))} km`;
}
