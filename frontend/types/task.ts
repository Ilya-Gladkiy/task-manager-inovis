export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  dueDate: Date;
  createdAt: Date;
  updatedAt: Date;
}

export enum TaskStatus {
  TODO = "TODO",
  IN_PROGRESS = "IN_PROGRESS",
  COMPLETED = "COMPLETED",
  CANCELLED = "CANCELLED",
}

export interface CreateTaskDto {
  title: string;
  description: string;
  status: TaskStatus;
  dueDate: string;
}

export type UpdateTaskDto = Partial<CreateTaskDto>;

export interface TaskQuery {
  status?: TaskStatus | null;
  sortBy?: "dueDate" | "createdAt" | "updatedAt";
  sortOrder?: "asc" | "desc";
}
