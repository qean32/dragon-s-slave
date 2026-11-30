import { useMyForm } from '@/lib/hook';
import { tagsFormSchema, tagsSchema } from '@/model';
import { FormProvider } from 'react-hook-form';

interface Props {
}

export const TagsForm = ({ }: Props) => {
    const { form, submitHandler } =
        useMyForm<tagsFormSchema>(
            tagsSchema,
            (data: tagsFormSchema) => { },
            () => { }
        )

    return (
        <FormProvider {...form}>
            <form onSubmit={submitHandler}>
            </form>
        </FormProvider>
    );
};
