import { useMyForm } from '@/lib/hook';
import { itemFormSchema, itemSchema } from '@/model';
import { FormProvider } from 'react-hook-form';

interface Props {
}

export const ItemForm = ({ }: Props) => {
    const { form, submitHandler } =
        useMyForm<itemFormSchema>(
            itemSchema,
            (data: itemFormSchema) => { },
            () => { }
        )

    return (
        <FormProvider {...form}>
            <form onSubmit={submitHandler}>
            </form>
        </FormProvider>
    );
};
