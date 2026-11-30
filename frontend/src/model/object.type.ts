import { idType, MediaType } from "./core";

export type objectType = {
    tags: string[],
    name: string,
    gallery: string[]
} & idType & MediaType;
