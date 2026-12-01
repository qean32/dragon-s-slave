import { idType, MediaType } from "./core";

export type itemType = {
    tags: string[],
    name: string,
    gallery: string[]
    kind: 'item'
} & idType & MediaType;
