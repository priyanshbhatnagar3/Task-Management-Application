import { Prisma, TaskPriority, TaskStatus } from '@prisma/client';
import { prisma } from '../utils/prisma.js';
import { TaskFilterQuery, TaskStats } from '../types/index.js';
import { AppError } from '../middleware/errorMiddleware.js';

export class TaskService {
  static async getTasks(userId: string, filters: TaskFilterQuery) {
    const { status, priority, search, sortBy = 'createdAt', sortOrder = 'desc', page, limit } = filters;

    const where: Prisma.TaskWhereInput = {
      userId,
    };

    if (status) {
      where.status = status as TaskStatus;
    }

    if (priority) {
      where.priority = priority as TaskPriority;
    }

    if (search && search.trim() !== '') {
      where.OR = [
        { title: { contains: search.trim(), mode: 'insensitive' } },
        { description: { contains: search.trim(), mode: 'insensitive' } },
      ];
    }

    // Build orderBy clause
    let orderBy: Prisma.TaskOrderByWithRelationInput = {};
    if (sortBy === 'priority') {
      // Prisma enums sort alphabetically by default, but we can order appropriately or by column
      orderBy = { priority: sortOrder };
    } else if (sortBy === 'dueDate') {
      orderBy = { dueDate: sortOrder };
    } else if (sortBy === 'title') {
      orderBy = { title: sortOrder };
    } else {
      orderBy = { createdAt: sortOrder };
    }

    // Pagination
    const pageNum = page ? parseInt(page, 10) : undefined;
    const limitNum = limit ? parseInt(limit, 10) : undefined;

    const take = limitNum && limitNum > 0 ? limitNum : undefined;
    const skip = pageNum && pageNum > 0 && take ? (pageNum - 1) * take : undefined;

    const [tasks, total] = await Promise.all([
      prisma.task.findMany({
        where,
        orderBy,
        take,
        skip,
      }),
      prisma.task.count({ where }),
    ]);

    return {
      tasks,
      meta: {
        total,
        page: pageNum || 1,
        limit: take || total,
        totalPages: take ? Math.ceil(total / take) : 1,
      },
    };
  }

  static async getTaskById(userId: string, taskId: string) {
    const task = await prisma.task.findUnique({
      where: { id: taskId },
    });

    if (!task) {
      throw new AppError(404, 'Task not found.');
    }

    if (task.userId !== userId) {
      throw new AppError(403, 'Forbidden. You do not have permission to view this task.');
    }

    return task;
  }

  static async createTask(
    userId: string,
    data: {
      title: string;
      description?: string | null;
      status?: TaskStatus;
      priority?: TaskPriority;
      dueDate?: Date | null;
    }
  ) {
    const task = await prisma.task.create({
      data: {
        title: data.title,
        description: data.description,
        status: data.status || TaskStatus.TODO,
        priority: data.priority || TaskPriority.MEDIUM,
        dueDate: data.dueDate,
        userId,
      },
    });

    return task;
  }

  static async updateTask(
    userId: string,
    taskId: string,
    data: {
      title?: string;
      description?: string | null;
      status?: TaskStatus;
      priority?: TaskPriority;
      dueDate?: Date | null;
    }
  ) {
    // Verify ownership first
    const existing = await prisma.task.findUnique({
      where: { id: taskId },
    });

    if (!existing) {
      throw new AppError(404, 'Task not found.');
    }

    if (existing.userId !== userId) {
      throw new AppError(403, 'Forbidden. You do not have permission to modify this task.');
    }

    const updatedTask = await prisma.task.update({
      where: { id: taskId },
      data: {
        ...(data.title !== undefined && { title: data.title }),
        ...(data.description !== undefined && { description: data.description }),
        ...(data.status !== undefined && { status: data.status }),
        ...(data.priority !== undefined && { priority: data.priority }),
        ...(data.dueDate !== undefined && { dueDate: data.dueDate }),
      },
    });

    return updatedTask;
  }

  static async patchStatus(userId: string, taskId: string, status: TaskStatus) {
    const existing = await prisma.task.findUnique({
      where: { id: taskId },
    });

    if (!existing) {
      throw new AppError(404, 'Task not found.');
    }

    if (existing.userId !== userId) {
      throw new AppError(403, 'Forbidden. You do not have permission to update this task.');
    }

    const updatedTask = await prisma.task.update({
      where: { id: taskId },
      data: { status },
    });

    return updatedTask;
  }

  static async deleteTask(userId: string, taskId: string) {
    const existing = await prisma.task.findUnique({
      where: { id: taskId },
    });

    if (!existing) {
      throw new AppError(404, 'Task not found.');
    }

    if (existing.userId !== userId) {
      throw new AppError(403, 'Forbidden. You do not have permission to delete this task.');
    }

    await prisma.task.delete({
      where: { id: taskId },
    });

    return { id: taskId };
  }

  static async getStats(userId: string): Promise<TaskStats> {
    const now = new Date();

    const [total, todo, inProgress, completed, highPriority, mediumPriority, lowPriority, overdue] =
      await Promise.all([
        prisma.task.count({ where: { userId } }),
        prisma.task.count({ where: { userId, status: TaskStatus.TODO } }),
        prisma.task.count({ where: { userId, status: TaskStatus.IN_PROGRESS } }),
        prisma.task.count({ where: { userId, status: TaskStatus.COMPLETED } }),
        prisma.task.count({ where: { userId, priority: TaskPriority.HIGH } }),
        prisma.task.count({ where: { userId, priority: TaskPriority.MEDIUM } }),
        prisma.task.count({ where: { userId, priority: TaskPriority.LOW } }),
        prisma.task.count({
          where: {
            userId,
            dueDate: { lt: now },
            status: { not: TaskStatus.COMPLETED },
          },
        }),
      ]);

    const completionRate = total > 0 ? Math.round((completed / total) * 1000) / 10 : 0;

    return {
      total,
      todo,
      inProgress,
      completed,
      highPriority,
      mediumPriority,
      lowPriority,
      overdue,
      completionRate,
    };
  }
}
