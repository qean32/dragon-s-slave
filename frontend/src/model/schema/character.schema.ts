import z from "zod";
import { tags, name, description, gallery } from "./core";

export const characterSchema = z.object({
    tags: tags,
    name: name,
    description: description,
    gallery: gallery
});

export type characterFormSchema = z.infer<typeof characterSchema>;
