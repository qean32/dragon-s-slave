import { idType, MediaType } from "./core";

export type mechanicsType = {
    tags: string[],
    name: string,
    gallery: string[]
    kind: 'mechanics'
} & idType & MediaType;
