import { defineStore } from "pinia";
import { posgradoFetch } from "../utils/posgradoFetch";
import * as _ from "lodash";
import { OperatingPlanFirstTemplate } from "../models/OperatingPlanFirstTemplate";
import { reactive, ref } from "vue";

export const useOperatingPlanFirstTemplateService = defineStore('operatingPlanFirstTemplate-service', {
  state: () => ({
    coreOperatingPlanFirstTemplate: {} as Partial<OperatingPlanFirstTemplate>,
    copyOperatingPlanFirstTemplate: {} as Partial<OperatingPlanFirstTemplate>,
    operatingPlanFirstTemplate: reactive({}) as Partial<OperatingPlanFirstTemplate>,
  }),
  actions: {
    async getOperatingPlanFirstTemplate(operatingPlanId: number) {
      await posgradoFetch(`/operating-plan-first-template/operating-plan/${operatingPlanId}`,
        {
          method: 'GET',
          async onRequestError(){},
          onResponse: async ({ request, options, response }) => {
            this.operatingPlanFirstTemplate = response._data;
          },
        },
      );
    },
    async getOperatingPlanFirstTemplateByOperatinPlanId(operatingPlanId: number) {
      await posgradoFetch(`/operating-plan-first-template/operating-plan/${operatingPlanId}`,
        {
          method: 'GET',
          async onRequestError(){},
          onResponse: async ({ request, options, response }) => {
            Object.assign(this.operatingPlanFirstTemplate, response._data);
          },
        },
      );
    },
    async updateOperatingPlanFirstTemplate(id: number, partialOperatingPlan: Partial<OperatingPlanFirstTemplate>) {
      const data = await posgradoFetch(`operating-plan-first-template/${id}`,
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
      await posgradoFetch(`/operating-plan-first-template/operating-plan/${operatingPlanId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: { [field]: value },
        onResponse: async ({ request, options, response }) => {
          Object.assign(this.operatingPlanFirstTemplate, {
            ...this.operatingPlanFirstTemplate,
            [field]: _.cloneDeep(value),
          });
        },
      });
    },
    async updateFields(
      id: number,
      data: Record<string, any>
    ): Promise<OperatingPlanFirstTemplate> {
      const response = await fetch(`${this.baseUrl}/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });

      if (!response.ok) throw new Error('Error updating fields');
      return response.json();
    },
    async getById(operatingPlanId: number) {
      const response = await posgradoFetch(`/operating-plan-first-template/operating-plan/${operatingPlanId}`)
      return response;
    }
  },
})
