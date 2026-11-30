import z from "zod";
import { tags, name, description, label, gallery } from "./core";

export const entitySchema = z.object({
    tags: tags,
    name: name,
    description: description,
    label: label,
    gallery: gallery,
});

export type entityFormSchema = z.infer<typeof entitySchema>;