import { getRequestContext } from '../context/request-context';
import { UnauthorizedError } from '../errors/unauthorized-error';
import { asyncHandler } from '../utils/async-handler';

export const usersController = {
   getMe: asyncHandler(async (req, res) => {
      const { user } = getRequestContext();

      if (!user) throw new UnauthorizedError('User not loged in');

      res.json({
         success: true,
         data: user,
      });
   }),
};
