import { prisma } from '../utils/prisma.js';
import { hashPassword, comparePassword } from '../utils/hash.js';
import { AppError } from '../middleware/errorMiddleware.js';

export class UserService {
  static async getProfile(userId: string) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        email: true,
        createdAt: true,
        updatedAt: true,
        _count: {
          select: { tasks: true },
        },
      },
    });

    if (!user) {
      throw new AppError(404, 'User not found.');
    }

    return user;
  }

  static async updateProfile(
    userId: string,
    data: {
      name?: string;
      email?: string;
      currentPassword?: string;
      newPassword?: string;
    }
  ) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      throw new AppError(404, 'User not found.');
    }

    const updateData: { name?: string; email?: string; password?: string } = {};

    if (data.name) {
      updateData.name = data.name;
    }

    if (data.email && data.email.toLowerCase() !== user.email) {
      // Check if new email is already taken
      const existing = await prisma.user.findUnique({
        where: { email: data.email.toLowerCase() },
      });

      if (existing) {
        throw new AppError(409, 'Email address is already in use by another account.');
      }
      updateData.email = data.email.toLowerCase();
    }

    if (data.newPassword) {
      if (!data.currentPassword) {
        throw new AppError(400, 'Current password is required to change password.');
      }

      const isMatch = await comparePassword(data.currentPassword, user.password);
      if (!isMatch) {
        throw new AppError(400, 'Incorrect current password.');
      }

      updateData.password = await hashPassword(data.newPassword);
    }

    const updated = await prisma.user.update({
      where: { id: userId },
      data: updateData,
      select: {
        id: true,
        name: true,
        email: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return updated;
  }
}
