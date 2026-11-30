import z from "zod";

export const password = z
    .string({
        error: (issue) =>
            issue.input === undefined ? 'Пароль обязателен' : undefined,
    })
    .regex(/^[A-Za-z0-9]+$/, 'Пароль должен состоять из латиница и цифр')
    .max(20, { message: 'Максимальная длина - 20' })
    .min(8, { message: 'Минимальная длина - 8' });

export const email = z.email({ message: 'Не валидная почта' });

// ---------- Общие поля для сущностей ----------

export const tags = z
    .array(z.string().min(1, { message: 'Тег не может быть пустым' }))
    .default([]);

export const name = z
    .string({
        error: (issue) =>
            issue.input === undefined ? 'Название обязательно' : undefined,
    })
    .min(2, { message: 'Минимальная длина - 2' })
    .max(60, { message: 'Максимальная длина - 60' });

export const description = z
    .string()
    .max(2000, { message: 'Максимальная длина - 2000' })
    .optional()
    .default('');

export const label = z
    .string()
    .max(60, { message: 'Максимальная длина - 60' })
    .optional()
    .default('');

export const gallery = z
    .array(z.url({ message: 'Ссылка должна быть валидным URL' }))
    .default([]);

export const confirmPassword = ({ confirmPassword, password }: { confirmPassword: string, password: string }, ctx: any) => {
    if (confirmPassword !== password) {
        ctx.addIssue({
            code: "custom",
            message: "Пароли не совпадают",
            path: ['confirmPassword']
        });
    }
}
