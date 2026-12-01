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
import { entityFormSchema, entitySchema } from '@/model';
import { FormProvider } from 'react-hook-form';
import { cn } from '@/lib/func';
import { LogoIcon } from '@/assets/icon';

interface Props {
    defaultValues?: Partial<entityFormSchema>;
    onSuccess?: (data: entityFormSchema) => void;
    onCancel?: () => void;
    className?: string;
}

export const STATUS_OPTIONS = [
    { value: 'any', label: 'Любой' },
    { value: 'ongoing', label: 'Онгоинг' },
    { value: 'released', label: 'Вышел' },
    { value: 'announced', label: 'Анонс' },
];

export const EntityForm = ({ onSuccess, className }: Props) => {
    const { form, submitHandler } = useMyForm<entityFormSchema>(
        entitySchema,
        (data) => onSuccess?.(data),
        () => { },
    );

    return (
        <FormProvider {...form}>
            <form onSubmit={submitHandler} className={cn('flex flex-col gap-8', className)} noValidate>
                <section className="flex flex-col gap-4">
                    <FormSectionTitle>Основное</FormSectionTitle>

                    <div className="flex items-start gap-5">
                        <CropImgInput aspect={4 / 5} name="label" labelClass="w-50 sm:w-58 bg-dark" />

                        <div className="flex min-w-0 flex-1 flex-col gap-4">
                            <TextInput name="name" title="Название сущности" placeholder="..." />
                            <MultipleSelect name="tags" options={STATUS_OPTIONS} icon={<LogoIcon />} title="Теги" />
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

                <Button type="submit" variant="secondary">Создать сущность</Button>
            </form>
        </FormProvider>
    );
};
