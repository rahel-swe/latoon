import { Router } from 'express';
import { authorize } from '../middleware/auth-middleware';
import { commentsController } from '../controllers/comments-controller';

const commentsRouter = Router();

commentsRouter.post('/', authorize(), commentsController.createComment);

commentsRouter.get(
   '/:postId',
   authorize({ allowAnonymous: true }),
   commentsController.getPostComments
);

commentsRouter.get(
   '/:postId/summary',
   authorize({ allowAnonymous: true }),
   commentsController.getPostCommentsSummary
);

commentsRouter.get(
   '/replies/:parentId',
   authorize({ allowAnonymous: true }),
   commentsController.getReplies
);

commentsRouter.put(
   '/:commentId',
   authorize(),
   commentsController.updateComment
);

commentsRouter.delete(
   '/:commentId',
   authorize(),
   commentsController.deleteComment
);

export default commentsRouter;
