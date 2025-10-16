import { defineStore } from "pinia";
import { posgradoFetch } from "../utils/posgradoFetch";
import * as _ from "lodash";
import { OperatingPlanSecondTemplate } from "../models/OperatingPlanSecondTemplate";
import { reactive } from "vue";

export const useOperatingPlanSecondTemplateService = defineStore('operatingPlanSecondTemplate-service', {
  state: () => ({
    coreOperatingPlanSecondTemplate: {} as Partial<OperatingPlanSecondTemplate>,
    copyOperatingPlanSecondTemplate: {} as Partial<OperatingPlanSecondTemplate>,
    operatingPlanSecondTemplate: reactive({}) as Partial<OperatingPlanSecondTemplate>,
  }),
  actions: {
    async getOperatingPlanSecondTemplate(operatingPlanId: number) {
      await posgradoFetch(`/operating-plan-second-template/operating-plan/${operatingPlanId}`,
        {
          method: 'GET',
          async onRequestError(){},
          onResponse: async ({ request, options, response }) => {
            this.operatingPlanSecondTemplate = response._data;
          },
        },
      );
    },
    async getOperatingPlanSecondTemplateByOperatinPlanId(operatingPlanId: number) {
      await posgradoFetch(`/operating-plan-second-template/operating-plan/${operatingPlanId}`,
        {
          method: 'GET',
          async onRequestError(){},
          onResponse: async ({ request, options, response }) => {
            Object.assign(this.operatingPlanSecondTemplate, response._data);
          },
        },
      );
    },
    async updateOperatingPlanSecondTemplate(id: number, partialOperatingPlan: Partial<OperatingPlanSecondTemplate>) {
      const data = await posgradoFetch(`operating-plan-second-template/${id}`,
        {
          method: 'PATCH',
          body: partialOperatingPlan,
        },
      );
      return data;
    },
    async updateField(
      operatingPlanId: number,
      field: string,
      value: any
    ) {
      await posgradoFetch(`/operating-plan-second-template/operating-plan/${operatingPlanId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: { [field]: value },
        onResponse: async ({ request, options, response }) => {
          Object.assign(this.operatingPlanSecondTemplate, {
            ...this.operatingPlanSecondTemplate,
            [field]: _.cloneDeep(value),
          });
        },
      });
    },
    async updateFields(
      id: number,
      data: Record<string, any>
    ): Promise<OperatingPlanSecondTemplate> {
      const response = await fetch(`${this.baseUrl}/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });

      if (!response.ok) throw new Error('Error updating fields');
      return response.json();
    },
    async getById(operatingPlanId: number) {
      const response = await posgradoFetch(`/operating-plan-second-template/operating-plan/${operatingPlanId}`)
      return response;
    }
  },
})
