import { idType, MediaType } from "./core";

export type entityType = {
    tags: string[],
    name: string,
    description: string,
    gallery: string[]
} & idType & MediaType;
