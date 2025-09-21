<template>
  <div class="max-w-2xl mx-auto">
    <h1 class="text-2xl font-bold mb-4">Task Manager</h1>

    <!-- Filter and Sort Controls -->
    <div class="mb-6 space-y-4">
      <!-- Status Filter -->
      <div>
        <h3 class="text-sm font-medium text-gray-700 mb-2">Filter by Status</h3>
        <div class="flex gap-2 flex-wrap">
          <button
            v-for="s in statuses"
            :key="s || 'ALL'"
            class="px-3 py-1 rounded border text-sm"
            :class="
              isStatusSelected(s)
                ? 'bg-blue-500 text-white'
                : 'bg-white hover:bg-gray-50'
            "
            @click="taskStore.setFilter(s)"
          >
            {{ s ?? "ALL" }}
          </button>
        </div>
      </div>

      <!-- Sorting Controls -->
      <div class="flex gap-4 items-end">
        <div class="flex-1 min-w-32">
          <label class="block text-sm font-medium text-gray-700 mb-1">
            Sort by
          </label>
          <select
            :value="taskStore.filter.sortBy || 'dueDate'"
            class="w-full border border-gray-300 rounded px-3 py-1 text-sm"
            @change="
              updateSorting(
                'sortBy',
                ($event.target as HTMLSelectElement).value,
              )
            "
          >
            <option value="dueDate">Due Date</option>
            <option value="createdAt">Created Date</option>
            <option value="updatedAt">Updated Date</option>
          </select>
        </div>

        <div class="flex-1 min-w-24">
          <label class="block text-sm font-medium text-gray-700 mb-1">
            Order
          </label>
          <select
            :value="taskStore.filter.sortOrder || 'desc'"
            class="w-full border border-gray-300 rounded px-3 py-1 text-sm"
            @change="
              updateSorting(
                'sortOrder',
                ($event.target as HTMLSelectElement).value,
              )
            "
          >
            <option value="asc">Ascending</option>
            <option value="desc">Descending</option>
          </select>
        </div>

        <div>
          <button
            class="px-3 py-1 text-sm border border-gray-300 rounded bg-gray-50 hover:bg-gray-100"
            @click="clearSorting"
          >
            Clear Sort
          </button>
        </div>
      </div>
    </div>

    <!-- Task List -->
    <div v-if="taskStore.loading">Loading...</div>
    <div v-else class="space-y-3">
      <div
        v-for="task in taskStore.filteredTasks"
        :key="task.id"
        class="p-4 bg-white shadow rounded flex justify-between items-center"
      >
        <div>
          <h2 class="font-semibold">{{ task.title }}</h2>
          <p class="text-sm text-gray-600">{{ task.description }}</p>
          <p class="text-xs text-gray-500">
            Due: {{ new Date(task.dueDate).toLocaleDateString() }}
          </p>
          <p class="text-xs">
            Status: <span class="font-medium">{{ task.status }}</span>
          </p>
        </div>
        <div class="flex gap-2">
          <button class="text-blue-500" @click="editTask(task)">Edit</button>
          <button class="text-red-500" @click="taskStore.deleteTask(task.id)">
            Delete
          </button>
        </div>
      </div>
    </div>

    <!-- Task Form -->
    <div class="mt-6 p-4 bg-white shadow rounded">
      <h2 class="font-semibold mb-2">
        {{ editingTask ? "Edit Task" : "Add Task" }}
      </h2>
      <form class="space-y-3" @submit.prevent="saveTask">
        <input
          v-model="form.title"
          placeholder="Title"
          class="w-full border px-2 py-1 rounded"
          required
        />
        <textarea
          v-model="form.description"
          placeholder="Description"
          class="w-full border px-2 py-1 rounded"
        />
        <select v-model="form.status" class="w-full border px-2 py-1 rounded">
          <option :value="TaskStatus.TODO">Todo</option>
          <option :value="TaskStatus.IN_PROGRESS">In Progress</option>
          <option :value="TaskStatus.COMPLETED">Completed</option>
        </select>
        <input
          v-model="form.dueDate"
          type="date"
          class="w-full border px-2 py-1 rounded"
          required
        />
        <button type="submit" class="bg-blue-500 text-white px-4 py-2 rounded">
          {{ editingTask ? "Update" : "Create" }}
        </button>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useTasksStore } from "@/stores/tasks";
import type { Task, CreateTaskDto, TaskQuery } from "@/types/task";
import { TaskStatus } from "@/types/task";

const taskStore = useTasksStore();
const statuses: (TaskStatus | null)[] = [
  null,
  TaskStatus.TODO,
  TaskStatus.IN_PROGRESS,
  TaskStatus.COMPLETED,
];

const form = ref<CreateTaskDto>({
  title: "",
  description: "",
  status: TaskStatus.TODO,
  dueDate: "",
});

const editingTask = ref<string | null>(null);

const isStatusSelected = (status: TaskStatus | null): boolean => {
  const currentStatus = taskStore.filter.status;

  if (status === null) {
    return currentStatus === null || currentStatus === undefined;
  }

  return currentStatus === status;
};

const updateSorting = (key: "sortBy" | "sortOrder", value: string) => {
  const newFilter = {
    ...taskStore.filter,
    [key]: value,
  };
  taskStore.fetchTasks(newFilter);
};

const clearSorting = () => {
  const clearedFilter: TaskQuery = {
    ...taskStore.filter,
    sortBy: "dueDate",
    sortOrder: "desc",
  };
  taskStore.fetchTasks(clearedFilter);
};

const saveTask = async () => {
  const { dueDate, ...restValues } = form.value;
  const payload = {
    ...restValues,
    dueDate: new Date(dueDate).toISOString(),
  };
  if (editingTask.value) {
    await taskStore.updateTask(editingTask.value, payload);
  } else {
    await taskStore.createTask(payload);
  }
  resetForm();
};

const editTask = (task: Task) => {
  editingTask.value = task.id;
  form.value = {
    title: task.title,
    description: task.description,
    status: task.status,
    dueDate: task.dueDate.toString().split("T")[0] || "",
  };
};

const resetForm = () => {
  editingTask.value = null;
  form.value = {
    title: "",
    description: "",
    status: TaskStatus.TODO,
    dueDate: "",
  };
};

onMounted(() => taskStore.fetchTasks());
</script>
