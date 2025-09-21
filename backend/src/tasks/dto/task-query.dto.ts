import { IsOptional, IsEnum, IsString } from "class-validator";
import { TaskStatus } from "@prisma/client";

export class TaskQueryDto {
  @IsOptional()
  @IsEnum(TaskStatus)
  status?: TaskStatus;

  @IsOptional()
  @IsString()
  sortBy?: "dueDate" | "createdAt" | "updatedAt";

  @IsOptional()
  @IsString()
  sortOrder?: "asc" | "desc";
}
