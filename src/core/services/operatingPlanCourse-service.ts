import { defineStore } from "pinia";
import { posgradoFetch } from "../utils/posgradoFetch";
import type { OperatingPlanCourse } from "../models/OperatingPlanCourse";
import * as _ from "lodash";
import { reactive, ref } from "vue";

export const useOperatingPlanCourseService = defineStore('operatingPlanCourse-service', {
  state: () => ({
    operatingPlanCourses: [] as OperatingPlanCourse[],
  }),
  actions: {
    async getOperatingPlanCourses() {
      await posgradoFetch(`/operating-plan-course`,
        {
          method: 'GET',
          async onRequestError(){},
          onResponse: async ({ request, options, response }) => {
            this.operatingPlanCourses = response._data;
          },
        },
      );
    },
    async getOperatingPlanCoursesByOperatingPlanId(operatingPlanId: number) {
      await posgradoFetch(`/operating-plan-course/operating-plan/${operatingPlanId}`,
        {
          method: 'GET',
          onResponse: async ({ request, options, response }) => {
            this.operatingPlanCourses = response._data;
          },
        },
      );
    },

    async updateDefaultOperatingPlanCoursesByOperatingPlanId(operatingPlanId: number) {
      await posgradoFetch(`/operating-plan-course/operating-plan/${operatingPlanId}/update`,
        {
          method: 'GET',
          onResponse: async ({ request, options, response }) => {
            this.operatingPlanCourses.splice(0, this.operatingPlanCourses.length, ...response._data);
          },
        },
      );
    },


    async getOperatingPlanCourse(id: number) {
      const operatingPlanCourse = this.operatingPlanCourses.find(p => p.id === id)
      return operatingPlanCourse;
    },
    async addOperatingPlanCourse(newOperatingPlanCourse: Partial<OperatingPlanCourse>) {
       await posgradoFetch(`operating-plan`,
        {
          method: 'POST',
          body: newOperatingPlanCourse,
          async onRequestError(){},//--
          onResponse: async ({ request, options, response }) => {
            this.operatingPlanCourses.push(response._data);
          },
        },
      );
    },

    async updateOperatingPlanCourse(id: number, partialOperatingPlanCourse: Partial<OperatingPlanCourse>) {
      await posgradoFetch(`operating-plan-course/${id}`,
        {
          method: 'PATCH',
          body: partialOperatingPlanCourse,
          async onRequestError(){},//--
          onResponse: async ({ request, options, response }) => {
            const index = this.operatingPlanCourses.findIndex(p => p.id === id);
            this.operatingPlanCourses[index] = response._data;
          },
        },
      );
    },
    async deleteOperatingPlanCourse(id: number) {
      await posgradoFetch(`operatingPlan/${id}`,
        {
          method: 'DELETE',
          async onRequestError(){},//--
          onResponse: async ({ request, options, response }) => {
            const index = this.operatingPlanCourses.findIndex(p => p.id === id);
            this.operatingPlanCourses.splice(index, 1);
          },
        },
      );
    },
    async deleteMultipleOperatingPlanCourse(ids: number[]) {
      await posgradoFetch(`operatingPlan`,
        {
          method: 'DELETE',
          body: { ids },
          async onRequestError(){},//--
          onResponse: async ({ request, options, response }) => {
            _.remove(this.operatingPlanCourses, (operatingPlan) => ids.includes(operatingPlan.id!));
          },
        },
      );
    }
  },
})
