import z from "zod";
import { tags, name, description, label, gallery } from "./core";

export const itemSchema = z.object({
    tags: tags,
    name: name,
    description: description,
    label: label,
    gallery: gallery,
});

export type itemFormSchema = z.infer<typeof itemSchema>;
