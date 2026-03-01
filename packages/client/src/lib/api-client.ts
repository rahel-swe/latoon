import axios from 'axios';

export const baseURL = process.env.NEXT_PUBLIC_BASE_URL;

const apiClient = axios.create({
  baseURL,
  withCredentials: true,
});

export default apiClient;
