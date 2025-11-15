import * as z from 'zod';
import 'dotenv/config';

const envSchema = z.object({
  PORT: z.coerce.number(),
  HOSTNAME: z.string(),
});

export const env = envSchema.parse(process.env);
