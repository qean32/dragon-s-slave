import z from "zod";
import { tags, name, description } from "./core";

export const mechanicsSchema = z.object({
    tags: tags,
    name: name,
    description: description,
});

export type mechanicsFormSchema = z.infer<typeof mechanicsSchema>;