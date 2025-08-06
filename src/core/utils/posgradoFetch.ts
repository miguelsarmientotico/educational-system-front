import { ofetch } from "ofetch";

export const posgradoFetch = ofetch.create({
  baseURL: 'http://localhost:8000/api',
  timeout: 10000,
  async onRequest({ options }) {
    options.headers = new Headers({
      ...options.headers,
      Authorization: `Bearer `
    });
  },
  async onResponseError({response}) {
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
