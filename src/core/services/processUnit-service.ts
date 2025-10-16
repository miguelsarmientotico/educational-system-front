import { defineStore } from "pinia";
import { posgradoFetch } from "../utils/posgradoFetch";
import type { ProcessUnit } from "../models/ProcessUnit";
import * as _ from "lodash";

export const useProcessUnitService = defineStore('processUnit-service', {
  state: () => ({
    processUnits: [] as ProcessUnit[],
  }),
  actions: {
    async getMeByProcessId(processId: number): Promise<ProcessUnit> {
      const processUnit = await posgradoFetch(`process-unit/me/process/${processId}`,
        {
          method: 'GET',
        },
      );
      return processUnit;
    },
    async getProcessUnits() {
      await posgradoFetch(`/process-unit`,
        {
          method: 'GET',
          async onRequestError(){},
          onResponse: async ({ request, options, response }) => {
            this.processUnits = response._data;
          },
        },
      );
    },
    async getProcessUnitsByUnitId(unitId: number = 0) {
      await posgradoFetch(`/processUnit?unit_id=${unitId}`,
        {
          method: 'GET',
          async onRequestError(){},
          onResponse: async ({ request, options, response }) => {
            this.processUnits = response._data;
          },
        },
      );
    },
    async getProcessUnitsByProcessId(processId: number = 0) {
      await posgradoFetch(`/process-unit/process/${processId}`,
        {
          method: 'GET',
          async onRequestError(){},
          onResponse: async ({ request, options, response }) => {
            this.processUnits = response._data;
          },
        },
      );
    },
    async getProcessUnit(id: number) {
      //const processUnit = this.processUnits.find(p => p.id === id)
      const processUnit = await posgradoFetch(`processUnit/${id}`,
        {
          method: 'GET',
        },
      );
      return processUnit;
    },
    async addProcessUnitMe(newProcessUnit: Partial<ProcessUnit>) {
       await posgradoFetch(`process-unit/me`,
        {
          method: 'POST',
          body: newProcessUnit,
          async onRequestError(){},//--
          onResponse: async ({ request, options, response }) => {
            this.processUnits.push(response._data);
          },
        },
      );
    },
    async addProcessUnit(newProcessUnit: Partial<ProcessUnit>) {
       await posgradoFetch(`processUnit`,
        {
          method: 'POST',
          body: newProcessUnit,
          async onRequestError(){},//--
          onResponse: async ({ request, options, response }) => {
            this.processUnits.push(response._data);
          },
        },
      );
    },

    async updateProcessUnit(id: number, partialProcessUnit: Partial<ProcessUnit>) {
      await posgradoFetch(`processUnit/${id}`,
        {
          method: 'PATCH',
          body: partialProcessUnit,
          async onRequestError(){},//--
          onResponse: async ({ request, options, response }) => {
            const index = this.processUnits.findIndex(p => p.id === id);
            this.processUnits[index] = response._data;
          },
        },
      );
    },
    async deleteProcessUnit(id: number) {
      await posgradoFetch(`processUnit/${id}`,
        {
          method: 'DELETE',
          async onRequestError(){},//--
          onResponse: async ({ request, options, response }) => {
            const index = this.processUnits.findIndex(p => p.id === id);
            this.processUnits.splice(index, 1);
          },
        },
      );
    },
    async deleteMultipleProcessUnit(ids: number[]) {
      await posgradoFetch(`processUnit`,
        {
          method: 'DELETE',
          body: { ids },
          async onRequestError(){},//--
          onResponse: async ({ request, options, response }) => {
            _.remove(this.processUnits, (processUnit) => ids.includes(processUnit.id!));
          },
        },
      );
    }
  },
})
