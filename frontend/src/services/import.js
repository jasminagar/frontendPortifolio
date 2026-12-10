import facade from "./apiSecurity";

const API_URL = import.meta.env.VITE_API_URL

export async function importCar(registrationNumber) {
  return await facade.fetchData(
    `/service-records/import/${encodeURIComponent(registrationNumber)}`,
    {
      method: 'POST'
    }
  );
}
