import facade from "./apiSecurity";

const API_URL = import.meta.env.VITE_API_URL

export async function imprtCar(registrationNumber, token) {
  const response = await fetch(
    `${API_URL}/service-records/import/${encodeURIComponent(registrationNumber)}`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    }
  );

  const responseText = await response.text();

  if (!response.ok) {
    console.error('Backend fejl:', responseText);
    throw new Error(`Import fejlede (${response.status}): ${responseText}`);
  }

  return responseText ? JSON.parse(responseText) : null;
}

export async function importCar(registrationNumber) {
  return await facade.fetchData(
    `/service-records/import/${encodeURIComponent(registrationNumber)}`,
    {
      method: 'POST'
    }
  );
}
