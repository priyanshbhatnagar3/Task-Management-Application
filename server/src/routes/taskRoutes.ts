import { Router } from 'express';
import { TaskController } from '../controllers/taskController.js';
import { authenticate } from '../middleware/authMiddleware.js';
import { validateBody } from '../middleware/validateMiddleware.js';
import { createTaskSchema, patchStatusSchema, updateTaskSchema } from '../utils/validators.js';

const router = Router();

// All task routes require authentication
router.use(authenticate);

// Task Stats summary endpoint
router.get('/stats/summary', TaskController.getStats);

// Task Collection Endpoints
router.get('/', TaskController.getTasks);
router.post('/', validateBody(createTaskSchema), TaskController.createTask);

// Individual Task Endpoints
router.get('/:id', TaskController.getTaskById);
router.put('/:id', validateBody(updateTaskSchema), TaskController.updateTask);
router.patch('/:id/status', validateBody(patchStatusSchema), TaskController.patchStatus);
router.delete('/:id', TaskController.deleteTask);

export default router;
