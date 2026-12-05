import z from "zod";
import { email, password } from "./core";

export const authSchema = z.object({
    email: email,
    password: password
});

export type authFormSchema = z.infer<typeof authSchema>
