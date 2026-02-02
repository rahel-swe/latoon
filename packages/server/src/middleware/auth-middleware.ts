import { fromNodeHeaders } from 'better-auth/node';
import { auth } from '../utils/auth';
import type { Request, Response, NextFunction } from 'express';
import type { UserRole } from '@contracts/shared/types/user-types';

export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    role: string;
  };
}

export async function Authenticate(
  request: AuthenticatedRequest,
  requiredRole?: string,
): Promise<{ code: string; message: string } | null> {
  try {
    const session = await auth.api.getSession({
      headers: fromNodeHeaders(request.headers),
    });

    if (!session) {
      return { code: 'UNAUTHORIZED', message: 'Authentication required' };
    }

    request.user = {
      id: session.user.id,
      role: session.user.role ?? 'user',
    };

    if (requiredRole && session.user.role !== requiredRole) {
      return { code: 'FORBIDDEN', message: 'Insufficient role' };
    }

    return null; // success
  } catch (error) {
    return { code: 'UNAUTHORIZED', message: 'Authentication error' };
  }
}

export function Authorize(requiredRole?: UserRole) {
  return async (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction,
  ) => {
    const result = await Authenticate(req, requiredRole);

    if (result) {
      return res.status(result.code === 'FORBIDDEN' ? 403 : 401).json({
        error: result,
      });
    }

    next();
  };
}
