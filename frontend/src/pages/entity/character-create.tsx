import { Layout } from '@/component/core';
import { Title } from '@/component/ui/title';
import { CharacterForm } from '@/component/widget';
import { useNavigate } from 'react-router-dom';

export const CreateCharacter = () => {
    const navigate = useNavigate();

    return (
        <Layout
            maxWidth="max-w-[1000px]"
            breadcrumbs={[
                { label: 'Главная', href: '/' },
                { label: 'Персонажи', href: '/characters' },
                { label: 'Создание' },
            ]}
        >
            <div className="flex flex-col gap-2">
                <Title as="h1" size="xl" className="text-platinum">
                    Новый персонаж
                </Title>
                <p className="text-sm text-smoke-muted">
                    Заполните информацию — имя, теги, описание и галерею. Всё можно
                    изменить позже.
                </p>
            </div>

            <div className="mt-6 rounded-2xl border border-smoke-border bg-dark-card p-5 sm:p-7 2xl:p-9">
                <CharacterForm
                    onSuccess={(data) => {
                        console.log('created', data);
                        navigate('/characters');
                    }}
                    onCancel={() => navigate(-1)}
                />
            </div>
        </Layout>
    );
};
