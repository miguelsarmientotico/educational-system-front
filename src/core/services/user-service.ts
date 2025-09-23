import { defineStore } from "pinia";
import { UserOptions } from "../models/UserOptions";
import { posgradoFetch } from "../utils/posgradoFetch";
import { reactive } from "vue";

export const useUserService = defineStore('user-service', {
  state: () => ({
    users: reactive([]) as UserOptions[],
  }),
  actions: {
    async getUsers() {
      await posgradoFetch(`/users`,
        {
          method: 'GET',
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
      await posgradoFetch(`users/fromSuperadmin`,
        {
          method: 'POST',
          body: newUser,
          onResponse: async ({ request, options, response }) => {
            this.users.push(response._data);
          },
        },
      );
    },

    async updateUser(id: number, partialUser: Partial<UserOptions>) {
      await posgradoFetch(`users/${id}`,
        {
          method: 'PATCH',
          body: partialUser,
          onResponse: async ({ request, options, response }) => {
            const index = this.users.findIndex(p => p.id === id);
            this.users[index] = response._data;
          },
        },
      );
    },
    async deleteUser(id: number) {
      await posgradoFetch(`users/${id}`,
        {
          method: 'DELETE',
          onResponse: async ({ request, options, response }) => {
            const index = this.users.findIndex(p => p.id === id);
            this.users.splice(index, 1);
          },
        },
      );
    }
  },
})
