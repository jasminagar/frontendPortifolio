const API_URL = 'http://165.245.241.134:7070/api/v1';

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

