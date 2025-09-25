import { defineStore } from "pinia";
import { posgradoFetch } from "../utils/posgradoFetch";
import type { OperatingPlan } from "../models/OperatingPlan";
import * as _ from "lodash";
import { OperatingPlanState } from "../enums/operatingPlan";
import { reactive } from "vue";

export const useOperatingPlanStateService = defineStore('operatingPlanState-service', {
  state: () => ({
    operatingPlan: reactive({
    }) as Partial<OperatingPlan>,
  }),
  actions: {
    async getOperatingPlanById(operatingPlanId: number) {
      await posgradoFetch(`/operating-plan/${operatingPlanId}`,
        {
          method: 'GET',
          async onRequestError(){},
          onResponse: async ({ request, options, response }) => {
            Object.assign(this.operatingPlan, response._data);
          },
        },
      );
    },

    async updateOperatingPlanSchool(id: number, partialOperatingPlan: Partial<OperatingPlan>) {
      await posgradoFetch(`operating-plan/change-state/school/${id}`,
        {
          method: 'PATCH',
          body: partialOperatingPlan,
          async onRequestError(){},//--
          onResponse: async ({ request, options, response }) => {
            Object.assign(this.operatingPlan, response._data);
          },
        },
      );
    },

    async updateOperatingPlanUnit(id: number, partialOperatingPlan: Partial<OperatingPlan>) {
      await posgradoFetch(`operating-plan/change-state/unit/${id}`,
        {
          method: 'PATCH',
          body: partialOperatingPlan,
          async onRequestError(){},//--
          onResponse: async ({ request, options, response }) => {
            Object.assign(this.operatingPlan, response._data);
          },
        },
      );
    },
  },
})
