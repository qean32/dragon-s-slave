import z from "zod";
import { galleryFiles, labelFile } from "./core";
import { tagsSchema } from "./tags.schema";

export const cardSchema = z.object({
    categoryId: z.number().int(),
    subCategoryId: z.number().int(),
    attributes: z.record(z.string(), z.unknown()).nullable(),

    name: z.string(),
    subtitle: z.string(),
    description: z.string(),
    label: labelFile,

    gallery: galleryFiles,
    tags: z.array(tagsSchema).nullable(),
})

export type cardFormSchema = z.infer<typeof cardSchema>;
