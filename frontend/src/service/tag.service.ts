// src/service/tag.ts
import {
    CreateTag,
    GetTags,
    DeleteTag,
} from "../../bindings/dragonfieldclient/wails3/tagservice";
import type { Tag } from "../../bindings/dragonfieldclient/model/models";

export interface TagListResult {
    tags: Tag[];
    total: number;
}

export class TagService {
    async create(name: string): Promise<Tag> {
        return CreateTag(name);
    }

    async list(skip = 0, take = 50, search: string | null = null): Promise<TagListResult> {
        return GetTags(skip, take, search);
    }

    async delete(id: number): Promise<void> {
        await DeleteTag(id);
    }
}

export const tagService = new TagService();
