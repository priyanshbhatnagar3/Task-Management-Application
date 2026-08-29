import { Response, NextFunction } from 'express';
import { AuthenticatedRequest } from '../types/index.js';
import { UserService } from '../services/userService.js';

export class UserController {
  static async getProfile(req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const userId = req.user!.id;
      const profile = await UserService.getProfile(userId);

      res.status(200).json({
        success: true,
        data: profile,
      });
    } catch (error) {
      next(error);
    }
  }

  static async updateProfile(req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const userId = req.user!.id;
      const { name, email, currentPassword, newPassword } = req.body;

      const updated = await UserService.updateProfile(userId, {
        name,
        email,
        currentPassword,
        newPassword,
      });

      res.status(200).json({
        success: true,
        message: 'Profile updated successfully',
        data: updated,
      });
    } catch (error) {
      next(error);
    }
  }
}
