import { z } from "zod";

export const LoginSchema = z.object({
  username: z.string().min(5).max(50),
  password: z.string().min(6).max(50),
});
