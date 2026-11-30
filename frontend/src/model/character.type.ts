import { idType } from "./core";

export type characterType = {
    tags: string[],
    name: string,
    description: string,
    label: string,
    gallery: string[],
    entity: string
} & idType
