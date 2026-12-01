import { idType, MediaType } from "./core";

export type entityType = {
    tags: string[],
    name: string,
    gallery: string[]
    kind: 'entity'
} & idType & MediaType;
