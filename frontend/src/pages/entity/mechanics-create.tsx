import { useNavigate } from 'react-router-dom';
import { Layout } from '@/component/core';
import { DragonBackground } from '@/component/ui';
import { MechanicsForm } from '@/component/widget';

export const CreateMechanics = () => {
    const navigate = useNavigate();

    return (
        <Layout
            maxWidth="max-w-[800px]"
            breadcrumbs={[
                { label: 'Главная', href: '/' },
                { label: 'Механики', href: '/mechanics' },
                { label: 'Создание' },
            ]}
        >
            <DragonBackground />
            <div className="relative">
                <header className="mb-8 flex flex-col gap-2">
                    <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl min-[900px]:text-5xl">
                        Новая механика
                    </h1>
                    <div className="mt-1 h-1 w-16 rounded-full bg-linear-to-r from-dragon-magic to-transparent" />
                </header>

                <div className="rounded-2xl bg-dark-primary/60 p-5 shadow-2xl backdrop-blur-sm sm:p-7 2xl:p-9">
                    <MechanicsForm
                        onSuccess={(data) => {
                            console.log('created', data);
                            navigate('/mechanics');
                        }}
                        onCancel={() => navigate(-1)}
                    />
                </div>
            </div>
        </Layout>
    );
};
