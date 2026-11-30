import { idType, MediaType } from "./core";

export type mechanicsType = {
    tags: string[],
    name: string,
} & idType & MediaType;
