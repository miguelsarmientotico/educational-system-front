import { defineStore } from "pinia";
import { posgradoFetch } from "../utils/posgradoFetch";
import type { Program } from "../models/Program";
import * as _ from "lodash";
import { ProgramState } from "../enums/program";
import { reactive } from "vue";

export const useProgramStateService = defineStore('programState-service', {
  state: () => ({
    program: reactive({
    }) as Partial<Program>,
  }),
  actions: {
    async getProgramById(programId: number) {
      await posgradoFetch(`/program/${programId}`,
        {
          method: 'GET',
          async onRequestError(){},
          onResponse: async ({ request, options, response }) => {
            Object.assign(this.program, response._data);
          },
        },
      );
    },

    async updateProgramSchool(id: number, partialProgram: Partial<Program>) {
      await posgradoFetch(`program/change-state/school/${id}`,
        {
          method: 'PATCH',
          body: partialProgram,
          async onRequestError(){},//--
          onResponse: async ({ request, options, response }) => {
            Object.assign(this.program, response._data);
          },
        },
      );
    },

    async updateProgramUnit(id: number, partialProgram: Partial<Program>) {
      await posgradoFetch(`program/change-state/unit/${id}`,
        {
          method: 'PATCH',
          body: partialProgram,
          async onRequestError(){},//--
          onResponse: async ({ request, options, response }) => {
            Object.assign(this.program, response._data);
          },
        },
      );
    },
  },
})
