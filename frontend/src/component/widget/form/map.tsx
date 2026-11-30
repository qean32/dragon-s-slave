import { useMyForm } from '@/lib/hook';
import { mapFormSchema, mapSchema } from '@/model';
import { FormProvider } from 'react-hook-form';

interface Props {
}

export const MapForm = ({ }: Props) => {
    const { form, submitHandler } =
        useMyForm<mapFormSchema>(
            mapSchema,
            (data: mapFormSchema) => { },
            () => { }
        )

    return (
        <FormProvider {...form}>
            <form onSubmit={submitHandler}>
            </form>
        </FormProvider>
    );
};
