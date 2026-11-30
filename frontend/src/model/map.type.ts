import { idType, MediaType } from "./core";

export type mapType = {
    tags: string[],
    name: string,
    gallery: string[]
} & idType & MediaType;
