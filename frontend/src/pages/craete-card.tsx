import { Layout } from '@/component/core';
import { CardForm } from '@/component/widget';
import { createCardKit } from '@/config';
import { useParams } from 'react-router-dom';

export const CreateCard = () => {
    const { category } = useParams()

    return (
        <Layout
            maxWidth="max-w-[800px]"
            breadcrumbs={[
                { label: 'Главная', href: '/' },
                { label: 'Персонажи', href: '/characters' },
                { label: 'Создание' },
            ]}
        >
            <div className="relative">
                <header className="mb-8 flex flex-col gap-2">
                    <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl min-[900px]:text-5xl">
                        Новый {createCardKit[category ?? "character"].placeholder}
                    </h1>
                    <div className="mt-1 h-1 w-16 rounded-full bg-linear-to-r from-dragon-magic to-transparent" />
                </header>

                <div className="rounded-2xl bg-dark-primary/60 p-5 shadow-2xl backdrop-blur-sm sm:p-7 2xl:p-9">
                    <CardForm {...createCardKit[category ?? "character"]} />
                </div>
            </div>
        </Layout>
    );
};
