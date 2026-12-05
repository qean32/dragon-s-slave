// src/lib/grpc.ts
export interface GrpcError {
    code: string;   // "Unauthenticated", "NotFound", ...
    message: string;
}

export class ApiError extends Error {
    code: string;
    constructor(e: GrpcError) {
        super(e.message);
        this.code = e.code;
        this.name = "ApiError";
    }
}

// Wails-методы возвращают [result, errDTO] как два значения.
// В JS это массив? Нет — Wails отдаёт объект { result, error } не всегда;
// на практике сигнатура `(T, error)` превращается в Promise<T>, а второй
// элемент доступен через отдельный объект. Проще: Wails кидает errDTO как
// reject, если второй возврат — error; для error (не error) он НЕ кидает.
// Поэтому проверяем вручную.
export function unwrap<T>(result: T, err: GrpcError | null | undefined): T {
    if (err) throw new ApiError(err);
    return result;
}

// Вариант для методов, возвращающих только error (void-подобных):
export function unwrapVoid(err: GrpcError | null | undefined): void {
    if (err) throw new ApiError(err);
}
