import { z } from 'zod';

export const authHeaderSchema = z.object({
  authorization: z.string().min(1),
});

export type AuthHeader = z.infer<typeof authHeaderSchema>;
