import { idType } from "./core";

export type mapType = {
    tags: string[],
    name: string,
    description: string,
    label: string,
    gallery: string[]
} & idType
