import { idType, MediaType } from "./core";
import { entityType } from "./entity.type";

export type characterType = {
    tags: string[],
    name: string,
    otherNames: string[],
    description: string,
    gallery: string[],
    entity: entityType,
} & idType & MediaType;
