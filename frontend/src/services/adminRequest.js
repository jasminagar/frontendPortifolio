import facade from "./apiSecurity";

const API_URL = import.meta.env.VITE_API_URL

export async function getAllCarsForUser(username){
    return await facade.fetchData(`/cars/user/${encodeURIComponent(username)}`,{
        method: 'GET'
});
}

export async function deleteCar(id){
  return await facade.fetchData(`/cars/delete/${id}`, {
    method: 'DELETE'
  });
}   

export async function getAllUsers(){
  return await facade.fetchData(`/users/all`);
}

export async function getUserByUsername(username){
  return await facade.fetchData(`/users/get/${encodeURIComponent(username)}`);
}