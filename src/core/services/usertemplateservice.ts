import { defineStore } from "pinia";
import { User } from "../models/User";
import { posgradoFetch } from "../utils/posgradoFetch";

export const useUserService = defineStore('user-service', {
  state: () => ({
    users: [] as User[],
  }),
  actions: {
    async getUsers(
      limit: number = 15,
      page: number = 1,
    ) {
      const users = await posgradoFetch(`/user`,
        {
          method: 'GET',
          query: {
            limit: limit as unknown as string,
            page: page as unknown as string,
          },
          async onRequestError(){},//--
          async onRequest(){},//Transformar solicitud
          async onResponseError(){},//Captura de errror del backend
          async onResponse(){},//Transformar respuesta del backend
        },
      );
      return users;
    },
    async getUser(id: number) {
      const user = await posgradoFetch(`user/${id}`,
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
    async addUser(newUser: Partial<User>) {
      const user = await posgradoFetch(`user`,
        {
          method: 'POST',
          body: newUser,
          async onRequestError(){},//--
          async onRequest(){},//Transformar solicitud
          async onResponseError(){},//Captura de errror del backend
          async onResponse(){},//Transformar respuesta del backend
        },
      );
      return user;
    },

    async updateUser(id: number, partialUser: Partial<User>) {
      const user = await posgradoFetch(`user/${id}`,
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
      const user = await posgradoFetch(`user/${id}`,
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
