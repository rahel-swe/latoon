import { fromNodeHeaders } from "better-auth/node";
import { auth } from "../utils/auth";
import type { Request, Response, NextFunction } from "express";
import type { UserRole } from "@contracts/shared/types/user-type";
import { AppError } from "../errors/app-error";
import { getRequestContext } from "../context/request-context";

export function authorize(requiredRole?: UserRole) {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const session = await auth.api.getSession({
        headers: fromNodeHeaders(req.headers),
      });

      if (!session) {
        throw new AppError("Authentication required", 401);
      }

      const ctx = getRequestContext();

      ctx.user = {
        id: session.user.id,
        role: (session.user.role as UserRole) ?? "user",
      };

      if (requiredRole && session.user.role !== requiredRole) {
        throw new AppError("Insufficient permissions", 403);
      }

      next();
    } catch (error) {
      next(error);
    }
  };
}
