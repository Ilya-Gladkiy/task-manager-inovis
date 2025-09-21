import { Inject, Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { Task } from "./entities/task.entity";
import { Prisma } from "@prisma/client";
import { CACHE_MANAGER, Cache } from "@nestjs/cache-manager";

@Injectable()
export class TasksService {
  constructor(
    private prisma: PrismaService,
    @Inject(CACHE_MANAGER) private cacheManager: Cache,
  ) {}

  async create(data: Prisma.TaskCreateInput): Promise<Task> {
    await this.invalidateCache();

    return this.prisma.task.create({
      data,
    });
  }

  async findAll(
    where?: Prisma.TaskWhereInput,
    orderBy?: Prisma.TaskOrderByWithRelationInput,
  ): Promise<Task[]> {
    return this.prisma.task.findMany({
      where,
      orderBy,
    });
  }

  async findOne(
    taskWhereUniqueInput: Prisma.TaskWhereUniqueInput,
  ): Promise<Task> {
    const task = await this.prisma.task.findUnique({
      where: taskWhereUniqueInput,
    });

    if (!task) {
      throw new NotFoundException(`Task not found`);
    }

    return task;
  }

  async update(
    where: Prisma.TaskWhereUniqueInput,
    data: Prisma.TaskUpdateInput,
  ): Promise<Task> {
    const task = await this.prisma.task.update({
      where,
      data,
    });

    await this.invalidateCache();

    return task;
  }

  async remove(where: Prisma.TaskWhereUniqueInput): Promise<Task> {
    await this.invalidateCache();

    return this.prisma.task.delete({
      where,
    });
  }

  private async invalidateCache(): Promise<void> {
    await this.cacheManager.clear();
  }
}
