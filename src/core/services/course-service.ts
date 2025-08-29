import { defineStore } from "pinia";
import { posgradoFetch } from "../utils/posgradoFetch";
import type { Course } from "../models/Course";
import * as _ from "lodash";

export const useCourseService = defineStore('course-service', {
  state: () => ({
    courses: [] as Course[],
  }),
  actions: {
    async getCourses() {
      await posgradoFetch(`/course`,
        {
          method: 'GET',
          async onRequestError(){},
          onResponse: async ({ response }) => {
            this.courses = response._data;
          },
        },
      );
    },
    async getCoursesByProgramId(programId: number) {
      await posgradoFetch(`/course?program_id=${programId}`,
        {
          method: 'GET',
          async onRequestError(){},
          onResponse: async ({ response }) => {
            this.courses = response._data;
          },
        },
      );
    },
    async getCourse(id: number) {
      const course = this.courses.find(p => p.id === id)
      /*
      const course = await posgradoFetch(`course/${id}`,
        {
          method: 'GET',
          async onRequest(){},//Transformar solicitud
          async onResponse(){},//Transformar respuesta del backend
          async onRequestError(){},//--
          async onResponseError(){},//Captura de errror del backend
        },
      );
      */
      return course;
    },
    async addCourse(newCourse: Partial<Course>) {
       await posgradoFetch(`course`,
        {
          method: 'POST',
          body: newCourse,
          async onRequestError(){},//--
          onResponse: async ({ response }) => {
            this.courses.push(response._data);
          },
        },
      );
    },

    async updateCourse(id: number, partialCourse: Partial<Course>) {
      await posgradoFetch(`course/${id}`,
        {
          method: 'PATCH',
          body: partialCourse,
          async onRequestError(){},//--
          onResponse: async ({ response }) => {
            const index = this.courses.findIndex(p => p.id === id);
            this.courses[index] = response._data;
          },
        },
      );
    },
    async deleteCourse(id: number) {
      await posgradoFetch(`course/${id}`,
        {
          method: 'DELETE',
          async onRequestError(){},//--
          onResponse: async () => {
            const index = this.courses.findIndex(p => p.id === id);
            this.courses.splice(index, 1);
          },
        },
      );
    },
    async deleteMultipleCourse(ids: number[]) {
      await posgradoFetch(`course`,
        {
          method: 'DELETE',
          body: { ids },
          async onRequestError(){},//--
          onResponse: async () => {
            _.remove(this.courses, (course) => ids.includes(course.id!));
          },
        },
      );
    }
  },
})
