import { jwtDecode } from 'jwt-decode';

// saves the token in local storage so it stays after a refresh
export function setToken(token) {
  localStorage.setItem('access_token', token);
}

export function getToken() {
  try {
    return localStorage.getItem('access_token');
  } catch (err) {
    return null; // local storage isnt there when next renders on the server
  }
}

export function removeToken() {
  localStorage.removeItem('access_token');
}

// decodes the token so we can get the userName out of it
export function readToken() {
  try {
    const token = getToken();
    return token ? jwtDecode(token) : null;
  } catch (err) {
    return null;
  }
}

// if theres a readable token then the user is logged in
export function isAuthenticated() {
  const token = readToken();
  return token ? true : false;
}

export async function authenticateUser(user, password) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/login`, {
    method: 'POST',
    body: JSON.stringify({ userName: user, password: password }),
    headers: {
      'content-type': 'application/json',
    },
  });

  const data = await res.json();

  if (res.status === 200) {
    setToken(data.token);
    return true;
  } else {
    throw new Error(data.message); // the login page shows this in the alert
  }
}

// same as authenticateUser but hits /register and sends password2, also doesnt save a token
export async function registerUser(user, password, password2) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/register`, {
    method: 'POST',
    body: JSON.stringify({ userName: user, password: password, password2: password2 }),
    headers: {
      'content-type': 'application/json',
    },
  });

  const data = await res.json();

  if (res.status === 200) {
    return true; // nothing to save, they just log in after
  } else {
    throw new Error(data.message);
  }
}