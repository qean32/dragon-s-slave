import { useMyForm } from '@/lib/hook';
import { resetPasswordFormSchema, resetPasswordSchema } from '@/model';
import { FormProvider } from 'react-hook-form';

interface Props {
}

export const ResetPasswordForm = ({ }: Props) => {
    const { form, submitHandler } =
        useMyForm<resetPasswordFormSchema>(
            resetPasswordSchema,
            (data: resetPasswordFormSchema) => { },
            () => { }
        )

    return (
        <FormProvider {...form}>
            <form onSubmit={submitHandler}>
            </form>
        </FormProvider>
    );
};
