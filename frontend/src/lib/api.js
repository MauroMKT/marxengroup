import axios from 'axios';

const BASE = process.env.REACT_APP_BACKEND_URL;

export const api = axios.create({
  baseURL: `${BASE}/api`,
  headers: { 'Content-Type': 'application/json' },
});

export async function createLead(payload) {
  const res = await api.post('/leads', payload);
  return res.data;
}

export async function getHealth() {
  const res = await api.get('/health');
  return res.data;
}
