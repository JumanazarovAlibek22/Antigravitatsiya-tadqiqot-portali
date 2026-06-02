// src/utils/auth.js
// Simple mock auth with a single hard‑coded admin user
// Username: Alibek
// Password: 22042012

export const login = (username, password) => {
  const VALID_USER = 'Alibek';
  const VALID_PASS = '22042012';
  if (username === VALID_USER && password === VALID_PASS) {
    const token = btoa(`${username}:${Date.now()}`);
    localStorage.setItem('currentUser', JSON.stringify({ username, isAdmin: true, token }));
    return true;
  }
  throw new Error('Invalid credentials');
};

export const logout = () => {
  localStorage.removeItem('currentUser');
};

export const getCurrentUser = () => JSON.parse(localStorage.getItem('currentUser'));
export const isAuthenticated = () => !!getCurrentUser();
export const isAdmin = () => getCurrentUser()?.isAdmin;
