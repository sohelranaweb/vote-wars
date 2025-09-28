import { Router } from "express";
import { UserController } from "./users.controller";

const usersRouter = Router();
const userController = new UserController();

usersRouter.post("/", userController.createUser);
usersRouter.get("/:id", userController.getUserById);
usersRouter.get("/", userController.getUsers);
usersRouter.patch("/:id", userController.updateUserById);
usersRouter.delete("/:id", userController.deleteUserById);

export default usersRouter;
