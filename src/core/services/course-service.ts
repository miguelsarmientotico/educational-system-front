import { defineStore } from "pinia";
import { posgradoFetch } from "../utils/posgradoFetch";
import type { Course } from "../models/Course";
import * as _ from "lodash";
import { reactive } from "vue";

export const useCourseService = defineStore('course-service', {
  state: () => ({
    courses: reactive<Course[]>([]),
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
      await posgradoFetch(`/course/program/${programId}`,
        {
          method: 'GET',
          onResponse: async ({ response }) => {
            this.courses = response._data;
          },
        },
      );
    },
    async getCourse(id: number) {
      const course = this.courses.find(p => p.id === id)
      return course;
    },
    async addCourse(newCourse: Partial<Course>) {
       await posgradoFetch(`course`,
        {
          method: 'POST',
          body: newCourse,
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
