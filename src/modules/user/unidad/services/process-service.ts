import { defineStore } from "pinia";
import { posgradoFetch } from "../utils/posgradoFetch";
import type { Process } from "../models/Process";
import * as _ from "lodash";

export const useUnitProcessService = defineStore('unitProcess-service', {
  state: () => ({
    processes: [] as Process[],
  }),
  actions: {
    async getProcesses() {
      await posgradoFetch(`/process`,
        {
          method: 'GET',
          async onRequestError(){},
          onResponse: async ({ response }) => {
            this.processes = response._data;
          },
        },
      );
    },
    async getProcess(id: number) {
      const process = this.processes.find(p => p.id === id)
      /*
      const process = await posgradoFetch(`process/${id}`,
        {
          method: 'GET',
          async onRequest(){},//Transformar solicitud
          async onResponse(){},//Transformar respuesta del backend
          async onRequestError(){},//--
          async onResponseError(){},//Captura de errror del backend
        },
      );
      */
      return process;
    },
    async addProcess(newProcess: Partial<Process>) {
       await posgradoFetch(`process`,
        {
          method: 'POST',
          body: newProcess,
          async onRequestError(){},//--
          onResponse: async ({ response }) => {
            this.processes.push(response._data);
          },
        },
      );
    },

    async updateProcess(id: number, partialProcess: Partial<Process>) {
      await posgradoFetch(`process/${id}`,
        {
          method: 'PATCH',
          body: partialProcess,
          async onRequestError(){},//--
          onResponse: async ({ response }) => {
            const index = this.processes.findIndex(p => p.id === id);
            this.processes[index] = response._data;
          },
        },
      );
    },
    async deleteProcess(id: number) {
      await posgradoFetch(`process/${id}`,
        {
          method: 'DELETE',
          async onRequestError(){},//--
          onResponse: async () => {
            const index = this.processes.findIndex(p => p.id === id);
            this.processes.splice(index, 1);
          },
        },
      );
    },
    async deleteMultipleProcess(ids: number[]) {
      await posgradoFetch(`process`,
        {
          method: 'DELETE',
          body: { ids },
          async onRequestError(){},//--
          onResponse: async () => {
            _.remove(this.processes, (process) => ids.includes(process.id!));
          },
        },
      );
    }
  },
})
