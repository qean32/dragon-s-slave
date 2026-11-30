import { useMyForm } from '@/lib/hook';
import { entityFormSchema, entitySchema } from '@/model';
import { FormProvider } from 'react-hook-form';

interface Props {
}

export const EntityForm = ({ }: Props) => {
    const { form, submitHandler } =
        useMyForm<entityFormSchema>(
            entitySchema,
            (data: entityFormSchema) => { },
            () => { }
        )

    return (
        <FormProvider {...form}>
            <form onSubmit={submitHandler}>
            </form>
        </FormProvider>
    );
};
