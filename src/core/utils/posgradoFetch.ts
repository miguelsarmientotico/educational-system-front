import { ofetch } from "ofetch";
import { useSessionStore } from "../store/session";

export const posgradoFetch = ofetch.create({
  baseURL: 'http://localhost:8000/api',
  timeout: 10000,
  onRequest: async ({ options }) => {
    const sessionStore = useSessionStore();
    const token = sessionStore.token;
    options.headers = new Headers({
      ...options.headers,
      Authorization: `Bearer ${token}`
    });
  },
  onResponseError: async ({response}) => {
    const error = {
      status: response.status,
      message: response._data?.message || 'Error Desconocido'
    };
    if(response.status === 401) {
      window.location.href = '/login'
    }
    throw error;
  }
});
