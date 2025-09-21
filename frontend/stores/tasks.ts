import { defineStore } from "pinia";
import type {
  Task,
  CreateTaskDto,
  UpdateTaskDto,
  TaskQuery,
} from "../types/task";
import { useRuntimeConfig } from "nuxt/app";

export const useTasksStore = defineStore("tasks", {
  state: () => ({
    tasks: [] as Task[],
    filter: {
      sortBy: "dueDate",
      sortOrder: "desc",
    } as TaskQuery,
    loading: false as boolean,
    error: null as string | null,
  }),
  getters: {
    filteredTasks: (state): Task[] => {
      if (!state.filter?.status) return state.tasks;
      return state.tasks.filter((t) => t.status === state.filter?.status);
    },
  },
  actions: {
    getBaseURL(): string {
      const config = useRuntimeConfig();
      return config.public.apiBase;
    },

    async fetchTasks(query: TaskQuery = {}) {
      this.loading = true;

      this.clearError();

      try {
        const params = new URLSearchParams();
        if (query.status) params.append("status", query.status);
        if (query.sortBy) params.append("sortBy", query.sortBy);
        if (query.sortOrder) params.append("sortOrder", query.sortOrder);

        this.tasks = await $fetch<Task[]>(
          `${this.getBaseURL()}/tasks?${params.toString()}`,
        );
        this.filter = { ...this.filter, ...query };
      } catch (error) {
        if (error instanceof Error) {
          this.error = error.message || "Failed to fetch tasks";
        } else {
          throw error;
        }
      } finally {
        this.loading = false;
      }
    },

    async createTask(task: CreateTaskDto) {
      this.loading = true;
      this.error = null;

      await $fetch<Task>(`${this.getBaseURL()}/tasks`, {
        method: "POST",
        body: task,
      });
      await this.fetchTasks(this.filter);
    },

    async updateTask(id: string, task: UpdateTaskDto) {
      await $fetch<Task>(`${this.getBaseURL()}/tasks/${id}`, {
        method: "PATCH",
        body: task,
      });
      await this.fetchTasks(this.filter);
    },

    async deleteTask(id: string) {
      await $fetch<Task>(`${this.getBaseURL()}/tasks/${id}`, {
        method: "DELETE",
      });
      this.tasks = this.tasks.filter((t) => t.id !== id);
    },

    setFilter(status: TaskQuery["status"]) {
      this.filter.status = status;
      this.fetchTasks(this.filter);
    },

    clearError() {
      this.error = null;
    },
  },
});
