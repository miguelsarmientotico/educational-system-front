import { http, HttpResponse } from 'msw';

export const userHandlers = [
  http.get('/resource', ({ request }) => {
    console.log(request.method, request.url)
  }),
  http.get('/resource', () => {
    return HttpResponse.text('hello world')
  }),
]
