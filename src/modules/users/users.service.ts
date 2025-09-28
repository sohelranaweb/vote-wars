import { Prisma } from "@prisma/client";
import { prisma } from "../../config/db";

export class UserService {
  async createUser(data: Prisma.UserCreateInput) {
    return await prisma.user.create({ data });
  }

  async getUsers() {
    return await prisma.user.findMany({
      orderBy: { id: "desc" },
    });
  }

  async getUserById(id: number) {
    return await prisma.user.findUnique({
      where: {
        id,
      },
    });
  }

  async updateUserById(id: number, data: Prisma.UserUpdateInput) {
    return await prisma.user.update({
      where: {
        id,
      },
      data,
    });
  }

  async deleteUserById(id: number) {
    return await prisma.user.delete({
      where: {
        id,
      },
    });
  }
}
