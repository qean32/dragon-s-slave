import z from "zod";

export const categorySchema = z.object({
    id: z.number().int(),
    name: z.string(),
});

export const subCategorySchema = z.object({
    id: z.number().int(),
    name: z.string(),
    categoryId: z.number().int(),
    category: categorySchema.nullish(),
});

export type categoryFormSchema = z.infer<typeof categorySchema>;
export type subCategoryFormSchema = z.infer<typeof subCategorySchema>;
