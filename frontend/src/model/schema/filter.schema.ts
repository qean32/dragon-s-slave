import z from "zod";
import { tags, name } from "./core";

export const filterSchema = z.object({
    tags: tags,
    type: z
        .string({
            error: (issue) =>
                issue.input === undefined ? 'Тип обязателен' : undefined,
        })
        .min(1, { message: 'Выберите тип' }),
    search: name.optional().or(z.literal('')),
});

export type filterFormSchema = z.infer<typeof filterSchema>;
