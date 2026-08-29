import { Response, NextFunction } from 'express';
import { AuthenticatedRequest, TaskFilterQuery } from '../types/index.js';
import { TaskService } from '../services/taskService.js';
import { TaskPriority, TaskStatus } from '@prisma/client';

export class TaskController {
  static async getTasks(req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const userId = req.user!.id;
      const filters: TaskFilterQuery = {
        status: req.query.status as TaskStatus | undefined,
        priority: req.query.priority as TaskPriority | undefined,
        search: req.query.search as string | undefined,
        sortBy: req.query.sortBy as any,
        sortOrder: req.query.sortOrder as any,
        page: req.query.page as string | undefined,
        limit: req.query.limit as string | undefined,
      };

      const result = await TaskService.getTasks(userId, filters);

      res.status(200).json({
        success: true,
        data: result.tasks,
        meta: result.meta,
      });
    } catch (error) {
      next(error);
    }
  }

  static async getStats(req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const userId = req.user!.id;
      const stats = await TaskService.getStats(userId);

      res.status(200).json({
        success: true,
        data: stats,
      });
    } catch (error) {
      next(error);
    }
  }

  static async getTaskById(req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const userId = req.user!.id;
      const taskId = req.params.id;

      const task = await TaskService.getTaskById(userId, taskId);

      res.status(200).json({
        success: true,
        data: task,
      });
    } catch (error) {
      next(error);
    }
  }

  static async createTask(req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const userId = req.user!.id;
      const { title, description, status, priority, dueDate } = req.body;

      const task = await TaskService.createTask(userId, {
        title,
        description,
        status,
        priority,
        dueDate,
      });

      res.status(201).json({
        success: true,
        message: 'Task created successfully',
        data: task,
      });
    } catch (error) {
      next(error);
    }
  }

  static async updateTask(req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const userId = req.user!.id;
      const taskId = req.params.id;
      const { title, description, status, priority, dueDate } = req.body;

      const task = await TaskService.updateTask(userId, taskId, {
        title,
        description,
        status,
        priority,
        dueDate,
      });

      res.status(200).json({
        success: true,
        message: 'Task updated successfully',
        data: task,
      });
    } catch (error) {
      next(error);
    }
  }

  static async patchStatus(req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const userId = req.user!.id;
      const taskId = req.params.id;
      const { status } = req.body;

      const task = await TaskService.patchStatus(userId, taskId, status);

      res.status(200).json({
        success: true,
        message: 'Task status updated successfully',
        data: task,
      });
    } catch (error) {
      next(error);
    }
  }

  static async deleteTask(req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const userId = req.user!.id;
      const taskId = req.params.id;

      await TaskService.deleteTask(userId, taskId);

      res.status(200).json({
        success: true,
        message: 'Task deleted successfully',
      });
    } catch (error) {
      next(error);
    }
  }
}
