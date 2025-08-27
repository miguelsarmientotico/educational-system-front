import { defineStore } from "pinia";
import { UserOptions } from "../models/UserOptions";
import { posgradoFetch } from "../utils/posgradoFetch";

export const useUserService = defineStore('user-service', {
  state: () => ({
    users: [] as UserOptions[],
  }),
  actions: {
    async getUsers() {
      await posgradoFetch(`/users`,
        {
          method: 'GET',
          async onRequestError(){},
          onResponse: async ({ response }) => {
            this.users = response._data;
          },
        },
      );
    },
    async getUser(id: number) {
      const user = await posgradoFetch(`users/${id}`,
        {
          method: 'GET',
          async onRequest(){},//Transformar solicitud
          async onResponse(){},//Transformar respuesta del backend
          async onRequestError(){},//--
          async onResponseError(){},//Captura de errror del backend
        },
      );
      return user;
    },
    async addUser(newUser: Partial<UserOptions>) {
      console.log('new users', newUser);
      await posgradoFetch(`users/fromSuperadmin`,
        {
          method: 'POST',
          body: newUser,
          async onRequestError(){},//--
          onResponse: async ({ request, options, response }) => {
            this.users.push(response._data);
          },
          async onResponseError(){}
        },
      );
    },

    async updateUser(id: number, partialUser: Partial<UserOptions>) {
      const user = await posgradoFetch(`users/${id}`,
        {
          method: 'PATCH',
          body: partialUser,
          async onRequestError(){},//--
          async onRequest(){},//Transformar solicitud
          async onResponseError(){},//Captura de errror del backend
          async onResponse(){},//Transformar respuesta del backend
        },
      );
      return user;
    },
    async deleteUser(id: number) {
      const user = await posgradoFetch(`users/${id}`,
        {
          method: 'DELETE',
          async onRequestError(){},//--
          async onRequest(){},//Transformar solicitud
          async onResponseError(){},//Captura de errror del backend
          async onResponse(){},//Transformar respuesta del backend
        },
      );
      return user;
    }

  },
})
