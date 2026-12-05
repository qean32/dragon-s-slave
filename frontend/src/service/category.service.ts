// src/service/category.ts
import {
    CreateCategory,
    GetCategories,
    DeleteCategory,
    CreateSubCategory,
    GetSubCategories,
    DeleteSubCategory,
} from "../../bindings/dragonfieldclient/wails3/categoryservice";
import type { Category, SubCategory } from "../../bindings/dragonfieldclient/model/models";

export class CategoryService {
    async create(name: string): Promise<Category> {
        return CreateCategory(name);
    }

    async list(skip = 0, take = 100): Promise<Category[]> {
        return GetCategories(skip, take);
    }

    async delete(id: number): Promise<void> {
        await DeleteCategory(id);
    }

    async createSub(categoryId: number, name: string): Promise<SubCategory> {
        return CreateSubCategory(categoryId, name);
    }

    async listSub(categoryId?: number | null): Promise<SubCategory[]> {
        return GetSubCategories(categoryId ?? null);
    }

    async deleteSub(id: number): Promise<void> {
        await DeleteSubCategory(id);
    }
}

export const categoryService = new CategoryService();
