import { idType, MediaType } from "./core";

export type objectType = {
    tags: string[],
    name: string,
    description: string,
    gallery: string[]
} & idType & MediaType;
