import { Router } from "express";
import { postController } from "../controllers/post-controller";
import { authorize } from "../middleware/auth-middleware";

const postsRouter = Router();

// public feeds
postsRouter.get("/", postController.getPostsFeed);
postsRouter.get("/events", postController.getEvents);

// single post
postsRouter.get(
  "/:id",
  authorize({ allowAnonymous: true }),
  postController.getPostById,
);

// post CRUD (auth + ownership)
postsRouter.post("/", authorize(), postController.createPost);
postsRouter.put("/:id", authorize(), postController.updatePost);
postsRouter.delete("/:id", authorize(), postController.deletePost);

export default postsRouter;
