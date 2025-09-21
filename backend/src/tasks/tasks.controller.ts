import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
} from "@nestjs/common";
import { TasksService } from "./tasks.service";
import { CreateTaskDto } from "./dto/create-task.dto";
import { UpdateTaskDto } from "./dto/update-task.dto";
import { TaskQueryDto } from "./dto/task-query.dto";
import { Task } from "./entities/task.entity";

@Controller("tasks")
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Post()
  create(@Body() createTaskDto: CreateTaskDto): Promise<Task> {
    return this.tasksService.create(createTaskDto);
  }

  @Get()
  findAll(@Query() query: TaskQueryDto): Promise<Task[]> {
    const { status, sortBy = "dueDate", sortOrder } = query;
    return this.tasksService.findAll(
      { status },
      {
        [sortBy]: sortOrder,
      },
    );
  }

  @Get(":id")
  findOne(@Param("id") id: string): Promise<Task> {
    return this.tasksService.findOne({
      id,
    });
  }

  @Patch(":id")
  update(
    @Param("id") id: string,
    @Body() updateTaskDto: UpdateTaskDto,
  ): Promise<Task> {
    return this.tasksService.update({ id }, updateTaskDto);
  }

  @Delete(":id")
  remove(@Param("id") id: string): Promise<Task> {
    return this.tasksService.remove({ id });
  }
}
