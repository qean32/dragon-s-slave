import {
    Button,
    GalleryInput,
    MultipleSelect,
    TextArea,
    TextInput,
} from '@/component/ui';
import { useMyForm } from '@/lib/hook';
import { characterFormSchema, characterSchema } from '@/model';
import { FormProvider } from 'react-hook-form';
import { cn } from '@/lib/func';

interface Props {
    defaultValues?: Partial<characterFormSchema>;
    onSuccess?: (data: characterFormSchema) => void;
    onCancel?: () => void;
    className?: string;
}

export const STATUS_OPTIONS = [
    { value: 'any', label: 'Любой' },
    { value: 'ongoing', label: 'Онгоинг' },
    { value: 'released', label: 'Вышел' },
    { value: 'announced', label: 'Анонс' },
];

export const ENTITY_OPTIONS = [
    { value: '1', label: 'Убийца Гоблинов' },
    { value: '2', label: 'Корона меча' },
    { value: '3', label: 'Убийца Гоблинов 2' },
];

export const CharacterForm = ({ onSuccess, onCancel, className }: Props) => {
    const { form, submitHandler } = useMyForm<characterFormSchema>(
        characterSchema,
        (data) => onSuccess?.(data),
        () => { },
    );

    return (
        <FormProvider {...form}>
            <form
                onSubmit={submitHandler}
                className={cn('flex flex-col gap-6', className)}
                noValidate
            >
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <TextInput
                        name="name"
                        title="Имя персонажа"
                        placeholder="Например, Дворф-шаман"
                    />
                    <TextInput
                        name="entity"
                        title="Сущность"
                        placeholder="К какой сущности относится"
                    />
                </div>

                <MultipleSelect
                    name="tags"
                    options={STATUS_OPTIONS}
                    icon={<></>}
                    title="Теги"
                />

                <TextArea
                    name="description"
                    title="Описание"
                />

                <GalleryInput name="gallery" title="Галерея персонажа" max={10} />

                <div className="flex flex-wrap justify-end gap-3 border-t border-smoke-border pt-5">
                    {onCancel && (
                        <Button type="button" variant="ghost" onClick={onCancel}>
                            Отмена
                        </Button>
                    )}
                    <Button type="submit" variant="primary">
                        Создать персонажа
                    </Button>
                </div>
            </form>
        </FormProvider>
    );
};
