import { Router } from "express";
import postsRouter from "./posts-router";
import commentsRouter from "./comments-router";
import likesRouter from "./likes-router";
import savesRouter from "./saves-router";

const apiRouter = Router();

apiRouter.use("/posts", postsRouter);
apiRouter.use("/comments", commentsRouter);
apiRouter.use("/likes", likesRouter);
apiRouter.use("/saves", savesRouter);

export default apiRouter;
