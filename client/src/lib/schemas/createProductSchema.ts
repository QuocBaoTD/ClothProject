import { z } from "zod";

const fileSchema = z
  .instanceof(File)
  .refine((file) => file.size > 0, {
    message: "File must be uploaded",
  })
  .transform((file) => ({
    ...file,
    preview: URL.createObjectURL(file),
  }));

export const createProductSchema = z
  .object({
    name: z.string({ required_error: "Name of product is required" }),
    description: z
      .string({ required_error: "Description is required" })
      .min(10, { message: "Description must be at least 10 characters" }),
    price: z.coerce
      .number({
        required_error: "Price is required",
      })
      .min(100, "price must be at least $100"),
    type: z.string({
      required_error: "Type is required",
    }),
    brand: z.string({
      required_error: "Brand is required",
    }),
    quantityInStock: z.coerce
      .number({
        required_error: "Quantity is required",
      })
      .min(1, "Quantity must be at least 1"),
    pictureUrl: z.string().optional(), //update picture
    file: fileSchema.optional(),
  })
  .refine((data) => data.pictureUrl || data.file, { //using refine to validate image when using optional
    message: "Please product image",
    path: ["file"],
  });

export type createProductSchema = z.infer<typeof createProductSchema>;
