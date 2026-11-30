import z from "zod";
import { tags, name, description, label, gallery } from "./core";

export const characterSchema = z.object({
    tags: tags,
    name: name,
    description: description,
    label: label,
    gallery: gallery,
    entity: z
        .string({
            error: (issue) =>
                issue.input === undefined ? 'Сущность обязательна' : undefined,
        })
        .min(1, { message: 'Выберите сущность' }),
});

export type characterFormSchema = z.infer<typeof characterSchema>;