import { IsString, IsEnum, IsDateString } from "class-validator";
import { TaskStatus } from "@prisma/client";

export class CreateTaskDto {
  @IsString()
  title: string;

  @IsString()
  description: string;

  @IsEnum(TaskStatus)
  status: TaskStatus;

  @IsDateString()
  dueDate: string;
}
