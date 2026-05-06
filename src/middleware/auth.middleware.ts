import { Request, Response, NextFunction } from 'express';
import { authHeaderSchema } from '../schemas/auth.schema';
import { ApiResponse } from '../types';

const VALID_ADMIN_TOKEN = process.env.VALID_ADMIN_TOKEN;

export function adminAuthMiddleware(
  req: Request,
  res: Response,
  next: NextFunction,
): void {
  const parsed = authHeaderSchema.safeParse(req.headers);

  if (!parsed.success) {
    const body: ApiResponse = {
      success: false,
      message: "Unauthorized",
    };
    res.status(401).json(body);
    return;
  }

  const { authorization } = parsed.data;

  if (authorization !== `Bearer ${VALID_ADMIN_TOKEN}`) {
    const body: ApiResponse = {
      success: false,
      message: "Forbidden",
    };
    res.status(403).json(body);
    return;
  }

  next();
}