import axios from 'axios';

export const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const Service = {
    get: <T>(url: string) => api.get<T>(url).then(res => res.data),
};
