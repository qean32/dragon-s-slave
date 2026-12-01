import { characterType } from "./character.type";
import { entityType } from "./entity.type";
import { mapType } from "./map.type";
import { mechanicsType } from "./mechanics.type";
import { itemType } from "./item.type";

export type idType = { id: number }

export type relatedType =
    | entityType
    | itemType
    | characterType
    | mechanicsType
    | mapType;
export type relatedListType = relatedType[];

export type MediaType = {
    rating: number,
    description: string
    votes: number,
    author: string,
    related: relatedListType
    label: string
}
