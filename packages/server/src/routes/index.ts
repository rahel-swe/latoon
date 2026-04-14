import { Router } from 'express';
import postsRouter from './posts-router';
import commentsRouter from './comments-router';
import likesRouter from './likes-router';
import savesRouter from './saves-router';
import sharesRouter from './shares-router';
import usersRouter from './users-router';
import servicesRouter from './services-router';

const apiRouter = Router();

apiRouter.use('/users', usersRouter);
apiRouter.use('/posts', postsRouter);
apiRouter.use('/comments', commentsRouter);
apiRouter.use('/likes', likesRouter);
apiRouter.use('/saves', savesRouter);
apiRouter.use('/shares', sharesRouter);
apiRouter.use('/services', servicesRouter);

export default apiRouter;
