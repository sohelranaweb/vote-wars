import { Request, Response } from "express";
import { UserService } from "./users.service";

const userService = new UserService();

export class UserController {
  async createUser(req: Request, res: Response) {
    try {
      const user = await userService.createUser(req.body);
      res.status(201).json({
        message: "User Created Successfully",
        data: user,
      });
    } catch (err) {
      console.error(err);
    }
  }

  async getUsers(req: Request, res: Response) {
    try {
      const user = await userService.getUsers();
      res.status(200).json({
        message: "User Retrieved Successfully",
        data: user,
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({
        message: "Erro",
        err,
      });
    }
  }
  async getUserById(req: Request, res: Response) {
    const user = await userService.getUserById(Number(req.params.id));
    res.status(200).json({
      message: "Single User Retrieved Successfully",
      data: user,
    });
    try {
    } catch (err) {
      console.error(err);
      res.status(500).json({
        message: "Erro",
        err,
      });
    }
  }

  async updateUserById(req: Request, res: Response) {
    try {
      const user = await userService.updateUserById(
        Number(req.params.id),
        req.body
      );
      res.status(200).json({
        message: "Single User Updated Successfully",
        data: user,
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({
        message: "Erro",
        err,
      });
    }
  }
  async deleteUserById(req: Request, res: Response) {
    try {
      const user = await userService.deleteUserById(Number(req.params.id));
      res.status(200).json({
        message: "User Deleted Successfully",
        data: user,
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({
        message: "Erro",
        err,
      });
    }
  }
}
