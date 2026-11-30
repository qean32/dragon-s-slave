import z from "zod";
import { tags, name, description, label, gallery } from "./core";

export const objectSchema = z.object({
    tags: tags,
    name: name,
    description: description,
    label: label,
    gallery: gallery,
});

export type objectFormSchema = z.infer<typeof objectSchema>;