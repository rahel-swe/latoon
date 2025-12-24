import { Router } from 'express';
import {
  createLostFound,
  getLostFoundList,
  getLostFoundById,
  updateLostFound,
} from '../controllers/lost-found-controller';
import { uploadLostFoundImages } from '../middleware/upload.middleware';

const lostFoundRouter = Router();

lostFoundRouter.get('/', getLostFoundList);

lostFoundRouter.post(
  '/',
  uploadLostFoundImages.array('images', 5),
  createLostFound
);

lostFoundRouter.get('/:id', getLostFoundById);

lostFoundRouter.put('/:id', updateLostFound);

export default lostFoundRouter;
