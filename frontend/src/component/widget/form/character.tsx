import { useMyForm } from '@/lib/hook';
import { characterFormSchema, characterSchema } from '@/model';
import { FormProvider } from 'react-hook-form';

interface Props {
}

export const CharacterForm = ({ }: Props) => {
    const { form, submitHandler } =
        useMyForm<characterFormSchema>(
            characterSchema,
            (data: characterFormSchema) => { },
            () => { }
        )

    return (
        <FormProvider {...form}>
            <form onSubmit={submitHandler}>
            </form>
        </FormProvider>
    );
};
