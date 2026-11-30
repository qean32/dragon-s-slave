import { useMyForm } from '@/lib/hook';
import { mechanicsFormSchema, mechanicsSchema } from '@/model';
import { FormProvider } from 'react-hook-form';

interface Props {
}

export const MechanicsForm = ({ }: Props) => {
    const { form, submitHandler } =
        useMyForm<mechanicsFormSchema>(
            mechanicsSchema,
            (data: mechanicsFormSchema) => { },
            () => { }
        )

    return (
        <FormProvider {...form}>
            <form onSubmit={submitHandler}>
            </form>
        </FormProvider>
    );
};
