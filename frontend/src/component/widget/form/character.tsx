import { MultipleSelect, TextArea } from '@/component/ui';
import { useMyForm } from '@/lib/hook';
import { characterFormSchema, characterSchema } from '@/model';
import { FormProvider } from 'react-hook-form';

interface Props {
}

export const STATUS_OPTIONS = [
    { value: 'any', label: 'Любой' },
    { value: 'ongoing', label: 'Онгоинг' },
    { value: 'released', label: 'Вышел' },
    { value: 'announced', label: 'Анонс' },
];

export const CharacterForm = ({ }: Props) => {
    const { form, submitHandler } =
        useMyForm<characterFormSchema>(
            characterSchema,
            (data: characterFormSchema) => { },
            () => { }
        )

    return (
        <FormProvider {...form}>
            <form onSubmit={submitHandler} className='w-[100vh]'>
                <MultipleSelect name='tags' options={STATUS_OPTIONS} icon={<></>} title='Тэги' />
                <TextArea title='Описание' name='description' />
            </form>
        </FormProvider>
    );
};
