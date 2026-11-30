import z from "zod";
import { tags, name, description, label, gallery } from "./core";

export const mapSchema = z.object({
    tags: tags,
    name: name,
    description: description,
    label: label,
    gallery: gallery,
});

export type mapFormSchema = z.infer<typeof mapSchema>;
