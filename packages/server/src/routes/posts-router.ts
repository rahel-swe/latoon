import { Router } from "express";
import { postController } from "../controllers/post-controller";
import { Authorize } from "../middleware/auth-middleware";

const postsRouter = Router();

// public feeds
postsRouter.get("/", postController.getPostsFeed);
postsRouter.get("/events", postController.getEvents);

// single post
postsRouter.get("/:id", Authorize(), postController.getPostById);

// post CRUD (auth + ownership)
postsRouter.post("/", Authorize(), postController.createPost);
postsRouter.put("/:id", Authorize(), postController.updatePost);
postsRouter.delete("/:id", Authorize(), postController.deletePost);

export default postsRouter;
