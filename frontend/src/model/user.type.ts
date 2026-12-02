import { idType } from "./core";

export type userType = {
    email: string
    bio: string
    name: string
    stats: {
        works: number
    }
} & idType
