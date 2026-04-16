import { fromNodeHeaders } from 'better-auth/node';
import { auth } from '../utils/auth';
import type { Request, Response, NextFunction } from 'express';
import type { UserRole } from '@contracts/shared/types/user-type';
import { getRequestContext } from '../context/request-context';
import { UnauthorizedError } from '../errors/unauthorized-error';
import { ForbiddenError } from '../errors/forbidden-error';

interface AuthorizeOptions {
   allowAnonymous?: boolean;
   mustHaveRole?: UserRole;
   // future-proof: can add scopes, permissions, etc.
}

export function authorize(options: AuthorizeOptions = {}) {
   const { mustHaveRole, allowAnonymous = false } = options;

   return async (req: Request, res: Response, next: NextFunction) => {
      try {
         const session = await auth.api.getSession({
            headers: fromNodeHeaders(req.headers),
         });

         if (!session && !allowAnonymous)
            throw new UnauthorizedError('Authentication required');

         const ctx = getRequestContext();

         ctx.user = session?.user
            ? {
                 id: session.user.id,
                 role: (session.user.role as UserRole) ?? 'user',
              }
            : undefined;

         if (
            mustHaveRole &&
            session?.user.role !== mustHaveRole &&
            !allowAnonymous
         ) {
            throw new ForbiddenError('Insufficient permissions');
         }

         next();
      } catch (error) {
         next(error);
      }
   };
}
