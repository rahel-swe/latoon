import axios from 'axios';

export const baseURL = process.env.NEXT_PUBLIC_BASE_URL;

export const CURRENT_CLIENT_URL = process.env.NEXT_PUBLIC_CLIENT_URL;

const apiClient = axios.create({
   baseURL,
   withCredentials: true,
});

export default apiClient;
