import { Router } from "express";
import { authorize } from "../middleware/auth-middleware";
import { usersController } from "../controllers/users-controller";

const usersRouter = Router();

usersRouter.get("/me", authorize(), usersController.getMe);

export default usersRouter;
