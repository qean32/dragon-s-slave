import { idType, MediaType } from "./core";
import { entityType } from "./entity.type";

export type characterType = {
    kind: 'character',
    tags: string[],
    name: string,
    otherNames: string[],
    gallery: string[],
    entity: entityType,
} & idType & MediaType;
