const API_URL = import.meta.env.VITE_API_URL

const TOKEN_KEY = 'token';

function setToken(token) {
  localStorage.setItem(TOKEN_KEY, token);
}

function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

function logout() {
  localStorage.removeItem(TOKEN_KEY);
}

//Decode JWT
function getTokenData() {
  const token = getToken();

  if (!token) return null;

  const parts = token.split('.');

  if (parts.length !== 3) return null;

  try {
    const payload = parts[1]
      .replace(/-/g, '+')
      .replace(/_/g, '/');

    const paddedPayload = payload.padEnd(
      payload.length + (4 - payload.length % 4) % 4,
      '='
    );

    return JSON.parse(atob(paddedPayload));
  } catch {
    return null;
  }
}

function loggedIn() {
  const token = getToken();

  if (!token) return false;

  const tokenData = getTokenData();

  // Acceptere tokens uden JWT format. Ved ikke om det skal beholdes eller ej.
  if (!tokenData) {
    if (token.split('.').length === 1) return true;

    logout();
    return false;
  }

  if (typeof tokenData.exp === 'number') {
    const isValid = tokenData.exp * 10000 > Date.now();

    if (!isValid) logout();

    return isValid;
  }

  return true;
}

async function login(username, password) {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    },
    body: JSON.stringify({
      username,
      password
    })
  });

  if (!response.ok) {
    const errorMessage = await response.text();
    throw new Error(errorMessage || `Login failed (${response.status})`);
  }

  const data = await response.json();

  if (!data.token) {
    throw new Error('No token received from server');
  }

  setToken(data.token);

  return data;
}

async function fetchData(url, options = {}) {
  // GET bruges som standard, hvis man ikke angiver en metode.
  const method = options.method || 'GET';

  const headers = {
    'Accept': 'application/json',
    ...options.headers
  };

  const token = getToken();

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  let body = options.body;

  if (body && typeof body !== 'string') {
    body = JSON.stringify(body);
    headers['Content-Type'] = 'application/json';
  }

  const response = await fetch(`${API_URL}${url}`, {
    ...options,
    method,
    headers,
    body
  });

  if (!response.ok) {
    const errorMessage = await response.text();
    throw new Error(errorMessage || `Request failed (${response.status})`);
  }

  // DELETE-forespørgsler kan returnere 204 uden indhold.
  if (response.status === 204) return null;

  return response.json();
}

function getUserRoles() {
  const tokenData = getTokenData();

  if (!tokenData) return [];

  const roles = tokenData.roles || '';

  // Backend kan sende roller som enten array eller tekst.
  return Array.isArray(roles)
    ? roles
    : roles.split(',').map(role => role.trim());
}

function hasUserAccess(neededRole, isLoggedIn) {
  return isLoggedIn && getUserRoles().includes(neededRole);
}

const facade = {
  setToken,
  getToken,
  loggedIn,
  login,
  logout,
  fetchData,
  getTokenData,
  getUserRoles,
  hasUserAccess
};

export default facade;
