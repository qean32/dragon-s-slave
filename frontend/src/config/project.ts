import { cardFormSchema } from "@/model";

export const nameProject = "DragonField"
export const slogan = "Поле дракона"

type KitType = {
    placeholder?: string
    defaultValues?: Partial<cardFormSchema>;
    aspect?: number
}

export const createCardKit: Record<string, KitType> = {
    "character": {
        placeholder: "Персонаж",
        aspect: 4 / 5,
        defaultValues: {
            categoryId: 1
        }
    },
    "entity": {
        placeholder: "Вид",
        aspect: 1,
        defaultValues: {
            categoryId: 2
        }
    },
    "item": {
        placeholder: "Предмет",
        aspect: 1,
        defaultValues: {
            categoryId: 3
        }
    },
    "mechanics": {
        placeholder: "Механика",
        aspect: 4 / 3,
        defaultValues: {
            categoryId: 4
        }
    },
    "map": {
        placeholder: "Карта",
        aspect: 4 / 3,
        defaultValues: {
            categoryId: 5
        }
    }
}
