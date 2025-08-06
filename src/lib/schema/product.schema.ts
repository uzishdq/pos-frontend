import { z } from "zod";

const name = z.string().min(5).max(100);
const price = z
  .string()
  .min(1)
  .max(7)
  .regex(/^\d+(\.\d{1,2})?$/, "Invalid price format");

export const CreateProductSchema = z.object({
  name: name,
  price: price,
});

export const UpdateOrDeleteProductSchema = z.object({
  id: z.uuid(),
  name: name,
  price: price,
});
