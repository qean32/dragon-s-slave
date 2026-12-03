import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Title } from '@/component/ui/title';
import { nameProject, slogan } from '@/config';

const BANNER_BG =
    'https://raw.githubusercontent.com/qean32/RebornPhoenix/refs/heads/main/public/img/carousel-item-4.jpg';

interface Props { }

export const MainBanner: React.FC<Props> = () => {
    const navigate = useNavigate();

    return (
        <section className="relative isolate overflow-hidden bg-darkness">
            <div
                className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${BANNER_BG})` }}
                aria-hidden
            />
            <div
                className="absolute inset-0 z-0 bg-dark/70"
                aria-hidden
            />
            <div
                className="absolute inset-0 z-0 bg-linear-to-r from-dark via-dark/60 to-transparent"
                aria-hidden
            />

            <div className="relative z-10 mx-auto flex min-h-[70vh] w-8/12 flex-col justify-center py-20">
                <p className="text-sm font-medium uppercase tracking-[0.2em] text-dragon-hover">
                    {nameProject}
                </p>
                <Title as="h1" size="xl" className="mt-4 max-w-3xl font-bold tracking-tight text-platinum">
                    {slogan}
                </Title>
                <p className="mt-5 max-w-xl text-lg text-text-secondary">
                    Каталог персонажей, существ, карт, механик и предметов.
                    Собирайте кампании, делитесь идеями и находите соавторов.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                    <button
                        type="button"
                        onClick={() => navigate('/catalog')}
                        className="rounded-xl bg-dragon px-6 py-3 text-sm font-semibold text-dragon-text-primary transition-colors hover:bg-dragon-hover"
                    >
                        Открыть каталог
                    </button>
                    <button
                        type="button"
                        onClick={() => navigate('/register')}
                        className="rounded-xl border border-border-hover px-6 py-3 text-sm font-semibold text-text-primary transition-colors hover:border-dragon-magic hover:text-dragon-hover"
                    >
                        Стать автором
                    </button>
                </div>
                <div className="mt-10 flex flex-wrap gap-x-8 gap-y-2 text-sm text-text-secondary">
                    <span><b className="text-text-primary">9 639</b> работ</span>
                    <span><b className="text-text-primary">2 400+</b> авторов</span>
                    <span><b className="text-text-primary">120</b> миров</span>
                </div>
            </div>
        </section>
    );
};
