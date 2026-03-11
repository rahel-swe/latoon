import { Router } from "express";
import { postController } from "../controllers/post-controller";
import { Authorize } from "../middleware/auth-middleware";
import { likeController } from "../controllers/like-controller";
import { saveController } from "../controllers/save-controller";

const postsRouter = Router();

// public feeds
postsRouter.get("/", postController.getPostsFeed);
postsRouter.get("/events", postController.getEvents);

// single post
postsRouter.get("/:postId", Authorize(), postController.getPostById);

// post CRUD (auth + ownership)
postsRouter.post("/", Authorize(), postController.createPost);
postsRouter.put("/:postId", Authorize(), postController.updatePost);
postsRouter.delete("/:postId", Authorize(), postController.deletePost);

export default postsRouter;
