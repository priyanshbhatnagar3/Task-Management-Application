import { describe, it, expect, vi, beforeEach } from 'vitest';
import request from 'supertest';
import { createApp } from '../src/app.js';
import { prisma } from '../src/utils/prisma.js';
import { generateToken } from '../src/utils/jwt.js';

vi.mock('../src/utils/prisma.js', () => ({
  prisma: {
    user: {
      findUnique: vi.fn(),
    },
    task: {
      findMany: vi.fn(),
      findUnique: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
      count: vi.fn(),
    },
    $connect: vi.fn(),
    $disconnect: vi.fn(),
  },
}));

const app = createApp();
const testUserId = 'user-test-123';
const testToken = generateToken({ userId: testUserId, email: 'test@example.com' });

describe('Task Management API Endpoints', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    // Default mock for authenticate middleware
    (prisma.user.findUnique as any).mockResolvedValue({
      id: testUserId,
      email: 'test@example.com',
      name: 'Test User',
    });
  });

  describe('POST /api/tasks', () => {
    it('should create a new task', async () => {
      const mockTask = {
        id: 'task-1',
        title: 'Design Wireframes',
        description: 'Create Figma wireframes for tasks page',
        status: 'TODO',
        priority: 'HIGH',
        dueDate: new Date().toISOString(),
        userId: testUserId,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      (prisma.task.create as any).mockResolvedValue(mockTask);

      const res = await request(app)
        .post('/api/tasks')
        .set('Authorization', `Bearer ${testToken}`)
        .send({
          title: 'Design Wireframes',
          description: 'Create Figma wireframes for tasks page',
          status: 'TODO',
          priority: 'HIGH',
        });

      expect(res.status).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data.title).toBe('Design Wireframes');
    });

    it('should fail creation when title is missing', async () => {
      const res = await request(app)
        .post('/api/tasks')
        .set('Authorization', `Bearer ${testToken}`)
        .send({
          description: 'No title provided',
        });

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
    });
  });

  describe('GET /api/tasks', () => {
    it('should retrieve tasks for the authenticated user', async () => {
      const mockTasks = [
        {
          id: 'task-1',
          title: 'Task 1',
          status: 'TODO',
          priority: 'HIGH',
          userId: testUserId,
        },
        {
          id: 'task-2',
          title: 'Task 2',
          status: 'IN_PROGRESS',
          priority: 'MEDIUM',
          userId: testUserId,
        },
      ];

      (prisma.task.findMany as any).mockResolvedValue(mockTasks);
      (prisma.task.count as any).mockResolvedValue(2);

      const res = await request(app)
        .get('/api/tasks')
        .set('Authorization', `Bearer ${testToken}`);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data).toHaveLength(2);
      expect(res.body.meta.total).toBe(2);
    });

    it('should pass search and status filters to database query', async () => {
      (prisma.task.findMany as any).mockResolvedValue([]);
      (prisma.task.count as any).mockResolvedValue(0);

      const res = await request(app)
        .get('/api/tasks?status=TODO&priority=HIGH&search=wireframe')
        .set('Authorization', `Bearer ${testToken}`);

      expect(res.status).toBe(200);
      expect(prisma.task.findMany).toHaveBeenCalledWith(
        expect.objectContaining({
          where: expect.objectContaining({
            userId: testUserId,
            status: 'TODO',
            priority: 'HIGH',
            OR: expect.any(Array),
          }),
        })
      );
    });
  });

  describe('GET /api/tasks/:id', () => {
    it('should return task when found and user is owner', async () => {
      const mockTask = {
        id: 'task-1',
        title: 'Task 1',
        userId: testUserId,
      };

      (prisma.task.findUnique as any).mockResolvedValue(mockTask);

      const res = await request(app)
        .get('/api/tasks/task-1')
        .set('Authorization', `Bearer ${testToken}`);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.id).toBe('task-1');
    });

    it('should return 403 when user does not own the task', async () => {
      const mockTask = {
        id: 'task-1',
        title: 'Other User Task',
        userId: 'other-user-456',
      };

      (prisma.task.findUnique as any).mockResolvedValue(mockTask);

      const res = await request(app)
        .get('/api/tasks/task-1')
        .set('Authorization', `Bearer ${testToken}`);

      expect(res.status).toBe(403);
      expect(res.body.success).toBe(false);
    });
  });

  describe('PATCH /api/tasks/:id/status', () => {
    it('should update task status', async () => {
      (prisma.task.findUnique as any).mockResolvedValue({
        id: 'task-1',
        userId: testUserId,
        status: 'TODO',
      });

      (prisma.task.update as any).mockResolvedValue({
        id: 'task-1',
        userId: testUserId,
        status: 'COMPLETED',
      });

      const res = await request(app)
        .patch('/api/tasks/task-1/status')
        .set('Authorization', `Bearer ${testToken}`)
        .send({ status: 'COMPLETED' });

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.status).toBe('COMPLETED');
    });
  });

  describe('DELETE /api/tasks/:id', () => {
    it('should delete task when owned by user', async () => {
      (prisma.task.findUnique as any).mockResolvedValue({
        id: 'task-1',
        userId: testUserId,
      });

      (prisma.task.delete as any).mockResolvedValue({
        id: 'task-1',
      });

      const res = await request(app)
        .delete('/api/tasks/task-1')
        .set('Authorization', `Bearer ${testToken}`);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
    });
  });

  describe('GET /api/tasks/stats/summary', () => {
    it('should return calculated productivity metrics', async () => {
      (prisma.task.count as any)
        .mockResolvedValueOnce(10) // total
        .mockResolvedValueOnce(3)  // todo
        .mockResolvedValueOnce(3)  // inProgress
        .mockResolvedValueOnce(4)  // completed
        .mockResolvedValueOnce(2)  // high
        .mockResolvedValueOnce(5)  // medium
        .mockResolvedValueOnce(3)  // low
        .mockResolvedValueOnce(1); // overdue

      const res = await request(app)
        .get('/api/tasks/stats/summary')
        .set('Authorization', `Bearer ${testToken}`);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.total).toBe(10);
      expect(res.body.data.completed).toBe(4);
      expect(res.body.data.completionRate).toBe(40);
    });
  });
});
