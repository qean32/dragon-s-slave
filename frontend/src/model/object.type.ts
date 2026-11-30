import { idType } from "./core";

export type objectType = {
    tags: string[],
    name: string,
    description: string,
    label: string,
    gallery: string[]
} & idType
