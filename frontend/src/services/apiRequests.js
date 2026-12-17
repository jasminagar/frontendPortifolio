import facade from "./apiSecurity";

const API_URL = import.meta.env.VITE_API_URL

export async function register(username, password){
    const response = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: {
      'Content-Type': 'application/json'
    },
        body: JSON.stringify({
            username, 
            password
        })
    });

    if(response.ok){
        console.log('Register succes: ' + username);
    }

    if (!response.ok) {
    throw new Error(`Login fejlede: ${response.status}`);
  } 

  return response.json();
}

export async function fetchModsForCarByUsername(username){
return await facade.fetchData(`/modifications/car/${username}`);
} 

export async function fetchCarsForUser(username){
  return await facade.fetchData(`/cars/user/${username}`);
}

export async function fetchServiceRecordsByUsername(username){
  return await facade.fetchData(`/service-records/service-records/${username}`);
}

export async function createModification(carId, newModification) {
  return await facade.fetchData(`/cars/${carId}/modifications`, {
    method: 'POST',
    body: {
      ...newModification,
      cost: Number(newModification.cost)
    }
  });
}

export async function deleteModification(id) {
  return await facade.fetchData(`/modifications/delete/${id}`, {
    method: 'DELETE'
  });
}

export async function deleteCar(id){
  return await facade.fetchData(`/cars/delete/${id}`, {
    method: 'DELETE'
  });
}