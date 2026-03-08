import { Router } from "express";
import { postController } from "../controllers/post-controller";
import { Authorize } from "../middleware/auth-middleware";
import { likeController } from "../controllers/like-controller";
import { saveController } from "../controllers/save-controller";

const postsRouter = Router();

// Posts
postsRouter.get("/", postController.getPostsFeed);
postsRouter.post("/", Authorize(), postController.createPost);

// Filter event from posts
postsRouter.get("/events", postController.getEvents);

postsRouter.get("/:id", Authorize(), postController.getPostById);
postsRouter.put("/:id", Authorize(), postController.updatePost);
postsRouter.delete("/:id", Authorize(), postController.deletePost);

// Likes
postsRouter.post("/:id/likes", Authorize(), likeController.likePost);
// user likes
postsRouter.delete("/:id/likes", Authorize(), likeController.unlikePost);
// user unlikes
postsRouter.get("/:id/likes", Authorize(), likeController.getPostLikes);
// likes list

// Saves
postsRouter.post("/:id/saves", Authorize(), saveController.savePost);
// user saves
postsRouter.delete("/:id/saves", Authorize(), saveController.unsavePost);
// user unsave
postsRouter.get("/:id/saves", Authorize(), saveController.getPostSaves);
// saves list

export default postsRouter;
