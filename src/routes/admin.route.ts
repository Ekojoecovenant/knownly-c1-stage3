import { Request, Response, Router } from 'express';
import { adminAuthMiddleware } from '../middleware/auth.middleware';
import { ApiResponse } from '../types';

const router: Router = Router();

router.get('/', adminAuthMiddleware, (_req: Request, res: Response) => {
  const body: ApiResponse = {
    success: true,
    message: "Welcome Admin",
  };
  res.status(200).json(body);
})

export default router;