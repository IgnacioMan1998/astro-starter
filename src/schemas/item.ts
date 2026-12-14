import { z } from 'zod';
export const itemSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  description: z.string(),
});
export const itemsSchema = z.array(itemSchema);
export type Item = z.infer<typeof itemSchema>;
