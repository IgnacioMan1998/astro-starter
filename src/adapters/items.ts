import { itemsSchema } from '../schemas/item';
/** Replace this mapping when a backend returns a different response shape. */
export function adaptItems(payload: unknown) {
  return itemsSchema.parse(payload);
}
