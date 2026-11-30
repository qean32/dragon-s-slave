import { idType } from "./core";

export type entityType = {
    tags: string[],
    name: string,
    description: string,
    label: string,
    gallery: string[]
} & idType
