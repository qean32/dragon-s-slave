import {
    Button,
    CropImgInput,
    FormSectionTitle,
    GalleryInput,
    MultipleSelect,
    TextArea,
    TextInput,
} from '@/component/ui';
import { useMyForm } from '@/lib/hook';
import { characterFormSchema, characterSchema } from '@/model';
import { FormProvider } from 'react-hook-form';
import { cn } from '@/lib/func';
import { LogoIcon } from '@/assets/icon';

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

export const CharacterForm = ({ defaultValues, onSuccess, onCancel, className }: Props) => {
    const { form, submitHandler } = useMyForm<characterFormSchema>(
        characterSchema,
        (data) => onSuccess?.(data),
        () => { },
    );

    return (
        <FormProvider {...form}>
            <form onSubmit={submitHandler} className={cn('flex flex-col gap-8', className)} noValidate>
                <section className="flex flex-col gap-4">
                    <FormSectionTitle>Основное</FormSectionTitle>

                    <div className="flex items-start gap-5">
                        <CropImgInput
                            aspect={2/2}
                            name="label"
                            labelClass="w-40 sm:w-40"
                        />

                        <div className="flex min-w-0 flex-1 flex-col gap-4">
                            <TextInput name="name" title="Имя персонажа" placeholder="..." />
                            <MultipleSelect
                                name="tags"
                                options={STATUS_OPTIONS}
                                icon={<LogoIcon />}
                                title="Теги"
                            />
                        </div>
                    </div>
                </section>

                <section className="flex flex-col gap-4">
                    <FormSectionTitle>Галерея</FormSectionTitle>
                    <GalleryInput name="gallery" title="" max={10} />
                </section>

                <section className="flex flex-col gap-4">
                    <FormSectionTitle>Описание</FormSectionTitle>
                    <TextArea name="description" title="" />
                </section>

                <div className="flex justify-end gap-3">
                    {onCancel && (
                        <Button type="button" variant="ghost" onClick={onCancel}>
                            Отмена
                        </Button>
                    )}
                    <Button type="submit" variant="secondary">
                        Создать персонажа
                    </Button>
                </div>
            </form>
        </FormProvider>
    );
};
