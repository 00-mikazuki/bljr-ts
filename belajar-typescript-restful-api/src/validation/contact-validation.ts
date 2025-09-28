import { z, ZodType } from "zod";

export class ContactValidation {
  static readonly CREATE: ZodType = z.object({
    first_name: z.string().min(1).max(100),
    last_name: z.string().max(100).optional(),
    email: z.email().max(100).optional(),
    phone: z.string().max(20).optional(),
  });

  static readonly UPDATE: ZodType = z.object({
    id: z.number().min(1),
    first_name: z.string().min(1).max(100).optional(),
    last_name: z.string().max(100).optional(),
    email: z.email().max(100).optional(),
    phone: z.string().max(20).optional(),
  }).refine((data) => {
    return data.first_name !== undefined ||
      data.last_name !== undefined ||
      data.email !== undefined ||
      data.phone !== undefined;
  }, { message: "At least one field must be provided to update" });

  static readonly SEARCH: ZodType = z.object({
    name: z.string().min(1).optional(),
    email: z.string().min(1).optional(),
    phone: z.string().min(1).optional(),
    page: z.number().min(1).positive(),
    size: z.number().min(1).max(100).positive(),
  });
}