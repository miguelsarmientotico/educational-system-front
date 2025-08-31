import { defineStore } from "pinia";
import { posgradoFetch } from "../utils/posgradoFetch";
import type { OperatingPlan } from "../models/OperatingPlan";
import * as _ from "lodash";

export const useOperatingPlanService = defineStore('operatingPlan-service', {
  state: () => ({
    operatingPlans: [] as OperatingPlan[],
  }),
  actions: {
    async getOperatingPlans() {
      await posgradoFetch(`/operating-plan`,
        {
          method: 'GET',
          async onRequestError(){},
          onResponse: async ({ request, options, response }) => {
            this.operatingPlans = response._data;
          },
        },
      );
    },
    async getOperatingPlansByProcessUnitId(processUnitId: number = 0) {
      await posgradoFetch(`/operating-plan?process_unit_id=${processUnitId}`,
        {
          method: 'GET',
          async onRequestError(){},
          onResponse: async ({ request, options, response }) => {
            this.operatingPlans = response._data;
          },
        },
      );
    },
    async getOperatingPlan(id: number) {
      const operatingPlan = this.operatingPlans.find(p => p.id === id)
      /*
      const operatingPlan = await posgradoFetch(`operatingPlan/${id}`,
        {
          method: 'GET',
          async onRequest(){},//Transformar solicitud
          async onResponse(){},//Transformar respuesta del backend
          async onRequestError(){},//--
          async onResponseError(){},//Captura de errror del backend
        },
      );
      */
      return operatingPlan;
    },
    async addOperatingPlan(newOperatingPlan: Partial<OperatingPlan>) {
       await posgradoFetch(`operating-plan`,
        {
          method: 'POST',
          body: newOperatingPlan,
          async onRequestError(){},//--
          onResponse: async ({ request, options, response }) => {
            this.operatingPlans.push(response._data);
          },
        },
      );
    },

    async updateOperatingPlan(id: number, partialOperatingPlan: Partial<OperatingPlan>) {
      await posgradoFetch(`operatingPlan/${id}`,
        {
          method: 'PATCH',
          body: partialOperatingPlan,
          async onRequestError(){},//--
          onResponse: async ({ request, options, response }) => {
            const index = this.operatingPlans.findIndex(p => p.id === id);
            this.operatingPlans[index] = response._data;
          },
        },
      );
    },
    async deleteOperatingPlan(id: number) {
      await posgradoFetch(`operatingPlan/${id}`,
        {
          method: 'DELETE',
          async onRequestError(){},//--
          onResponse: async ({ request, options, response }) => {
            const index = this.operatingPlans.findIndex(p => p.id === id);
            this.operatingPlans.splice(index, 1);
          },
        },
      );
    },
    async deleteMultipleOperatingPlan(ids: number[]) {
      await posgradoFetch(`operatingPlan`,
        {
          method: 'DELETE',
          body: { ids },
          async onRequestError(){},//--
          onResponse: async ({ request, options, response }) => {
            _.remove(this.operatingPlans, (operatingPlan) => ids.includes(operatingPlan.id!));
          },
        },
      );
    }
  },
})
