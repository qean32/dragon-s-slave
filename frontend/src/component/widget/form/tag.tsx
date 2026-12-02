import { FormSectionTitle, Button, TextInput } from '@/component/ui';
import { cn } from '@/lib/func';
import { useMyForm } from '@/lib/hook';
import { tagsFormSchema, tagsSchema } from '@/model';
import { FormProvider } from 'react-hook-form';

interface Props {
    className?: string;
}

export const TagForm = ({ className }: Props) => {
    const { form, submitHandler } =
        useMyForm<tagsFormSchema>(
            tagsSchema,
            (data: tagsFormSchema) => { },
            () => { }
        )

    return (
        <FormProvider {...form}>
            <form onSubmit={submitHandler} className={cn('flex flex-col gap-8', className)} noValidate>
                <section className="flex flex-col gap-4">
                    <FormSectionTitle> </FormSectionTitle>
                    <TextInput name='name' placeholder='...' />
                </section>

                <Button type="submit" variant="secondary">Создать тэг</Button>
            </form>
        </FormProvider>
    );
};
