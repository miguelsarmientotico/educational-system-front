import { defineStore } from "pinia";
import { posgradoFetch } from "../utils/posgradoFetch";
import type { Unit } from "../models/Unit";
import * as _ from "lodash";

export const useUnitService = defineStore('unit-service', {
  state: () => ({
    units: [] as Unit[],
  }),
  actions: {
    async getUnits() {
      await posgradoFetch(`/unit`,
        {
          method: 'GET',
          async onRequestError(){},
          onResponse: async ({ request, options, response }) => {
            this.units = response._data;
          },
        },
      );
    },
    async getUnit(id: number) {
      const unit = this.units.find(p => p.id === id)
      /*
      const unit = await posgradoFetch(`unit/${id}`,
        {
          method: 'GET',
          async onRequest(){},//Transformar solicitud
          async onResponse(){},//Transformar respuesta del backend
          async onRequestError(){},//--
          async onResponseError(){},//Captura de errror del backend
        },
      );
      */
      return unit;
    },
    async addUnit(newUnit: Partial<Unit>) {
       await posgradoFetch(`unit`,
        {
          method: 'POST',
          body: newUnit,
          async onRequestError(){},//--
          onResponse: async ({ request, options, response }) => {
            this.units.push(response._data);
          },
        },
      );
    },

    async updateUnit(id: number, partialUnit: Partial<Unit>) {
      await posgradoFetch(`unit/${id}`,
        {
          method: 'PATCH',
          body: partialUnit,
          async onRequestError(){},//--
          onResponse: async ({ request, options, response }) => {
            const index = this.units.findIndex(p => p.id === id);
            this.units[index] = response._data;
          },
        },
      );
    },
    async deleteUnit(id: number) {
      await posgradoFetch(`unit/${id}`,
        {
          method: 'DELETE',
          async onRequestError(){},//--
          onResponse: async ({ request, options, response }) => {
            const index = this.units.findIndex(p => p.id === id);
            this.units.splice(index, 1);
          },
        },
      );
    },
    async deleteMultipleUnit(ids: number[]) {
      await posgradoFetch(`unit`,
        {
          method: 'DELETE',
          body: { ids },
          async onRequestError(){},//--
          onResponse: async ({ request, options, response }) => {
            _.remove(this.units, (unit) => ids.includes(unit.id!));
          },
        },
      );
    },
    async import(files: File[] | File) {
      let file;
      if (Array.isArray(files)) {
        // Es un array - tomar el primer archivo
        if (files.length === 0) {
          throw new Error('No se seleccionó ningún archivo');
        }
        file = files[0];
      } else {
        // Es un file individual
        if (!files) {
          throw new Error('No se seleccionó ningún archivo');
        }
        file = files;
      }
      const formData = new FormData();
      formData.append('file', file);
      const response = await posgradoFetch(`unit/import`,
        {
          method: 'POST',
          body: formData,
        },
      );
      return response;
    }
  },
})
