import { idType, MediaType } from "./core";

export type characterType = {
    kind: 'character',
    tags: string[],
    name: string,
    otherNames: string[],
    gallery: string[],
} & idType & MediaType;
