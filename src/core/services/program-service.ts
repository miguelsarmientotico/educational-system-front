import { defineStore } from "pinia";
import { posgradoFetch } from "../utils/posgradoFetch";
import type { Program } from "../models/Program";
import * as _ from "lodash";

export const useProgramService = defineStore('program-service', {
  state: () => ({
    programs: [] as Program[],
  }),
  actions: {
    async getProgramsMe() {
      await posgradoFetch(`/program/me`,
        {
          method: 'GET',
          async onRequestError(){},
          onResponse: async ({ request, options, response }) => {
            this.programs = response._data;
          },
        },
      );
    },
    async getPrograms() {
      await posgradoFetch(`/program`,
        {
          method: 'GET',
          async onRequestError(){},
          onResponse: async ({ request, options, response }) => {
            this.programs = response._data;
          },
        },
      );
    },
    async getProgramsByUnitId(unitId: number = 0) {
      await posgradoFetch(`/program?unit_id=${unitId}`,
        {
          method: 'GET',
          async onRequestError(){},
          onResponse: async ({ request, options, response }) => {
            this.programs = response._data;
          },
        },
      );
    },
    async getProgram(id: number) {
      const program = this.programs.find(p => p.id === id)
      /*
      const program = await posgradoFetch(`program/${id}`,
        {
          method: 'GET',
          async onRequest(){},//Transformar solicitud
          async onResponse(){},//Transformar respuesta del backend
          async onRequestError(){},//--
          async onResponseError(){},//Captura de errror del backend
        },
      );
      */
      return program;
    },
    async addProgram(newProgram: Partial<Program>) {
       await posgradoFetch(`program`,
        {
          method: 'POST',
          body: newProgram,
          async onRequestError(){},//--
          onResponse: async ({ request, options, response }) => {
            this.programs.push(response._data);
          },
        },
      );
    },

    async updateProgram(id: number, partialProgram: Partial<Program>) {
      await posgradoFetch(`program/${id}`,
        {
          method: 'PATCH',
          body: partialProgram,
          async onRequestError(){},//--
          onResponse: async ({ request, options, response }) => {
            const index = this.programs.findIndex(p => p.id === id);
            this.programs[index] = response._data;
          },
        },
      );
    },
    async deleteProgram(id: number) {
      await posgradoFetch(`program/${id}`,
        {
          method: 'DELETE',
          async onRequestError(){},//--
          onResponse: async ({ request, options, response }) => {
            const index = this.programs.findIndex(p => p.id === id);
            this.programs.splice(index, 1);
          },
        },
      );
    },
    async deleteMultipleProgram(ids: number[]) {
      await posgradoFetch(`program`,
        {
          method: 'DELETE',
          body: { ids },
          async onRequestError(){},//--
          onResponse: async ({ request, options, response }) => {
            _.remove(this.programs, (program) => ids.includes(program.id!));
          },
        },
      );
    }
  },
})
