import z from "zod";
import { name } from "./core";

export const tagsSchema = z.object({
    name: name,
});

export type tagsFormSchema = z.infer<typeof tagsSchema>;
