import { idType, MediaType } from "./core";

export type mechanicsType = {
    tags: string[],
    name: string,
    description: string
} & idType & MediaType;
