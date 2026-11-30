import { useMyForm } from '@/lib/hook';
import { objectFormSchema, objectSchema } from '@/model';
import { FormProvider } from 'react-hook-form';

interface Props {
}

export const ObjectForm = ({ }: Props) => {
    const { form, submitHandler } =
        useMyForm<objectFormSchema>(
            objectSchema,
            (data: objectFormSchema) => { },
            () => { }
        )

    return (
        <FormProvider {...form}>
            <form onSubmit={submitHandler}>
            </form>
        </FormProvider>
    );
};
