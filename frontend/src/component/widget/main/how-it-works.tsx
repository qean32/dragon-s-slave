import React from 'react';
import { useNavigate } from 'react-router-dom';

const STEPS = [
    {
        n: '01',
        title: 'Создайте мир',
        text: 'Заведите проект и опишите его в двух словах — остальное добавите по ходу.',
    },
    {
        n: '02',
        title: 'Наполните каталог',
        text: 'Добавляйте персонажей, существ, карты, механики и предметы из готовых шаблонов.',
    },
    {
        n: '03',
        title: 'Поделитесь',
        text: 'Опубликуйте мир, пригласите соавторов и ведите кампанию прямо на платформе.',
    },
];

interface Props { }

export const HowItWorks: React.FC<Props> = () => {
    const navigate = useNavigate();

    return (
        <section className="flex w-full justify-center py-20">
            <div className="w-8/12">
                <div className="flex flex-wrap items-end justify-between gap-4">
                    <div className="max-w-xl">
                        <p className="text-sm font-medium uppercase tracking-wider text-dragon-hover">
                            Процесс
                        </p>
                        <p className="mt-2 text-5xl font-bold tracking-tight text-platinum">
                            Как это <span className="text-dragon">работает</span>
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={() => navigate('/catalog')}
                        className="text-sm font-medium text-text-secondary transition-colors hover:text-dragon-hover"
                    >
                        Посмотреть примеры →
                    </button>
                </div>

                <div className="relative mt-12">
                    {/* Соединительная линия (только на десктопе) */}
                    <div
                        className="absolute left-0 right-0 top-7 hidden h-px bg-linear-to-r from-transparent via-border-hover to-transparent md:block"
                        aria-hidden
                    />

                    <div className="grid gap-10 md:grid-cols-3 md:gap-6">
                        {STEPS.map((s, i) => (
                            <article key={s.n} className="relative flex flex-col">
                                <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-border bg-dark-primary text-xl font-bold text-dragon">
                                    {s.n}
                                </div>

                                <p className="mt-6 text-xl font-semibold text-text-primary">
                                    {s.title}
                                </p>
                                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                                    {s.text}
                                </p>

                                {i < STEPS.length - 1 && (
                                    <span
                                        className="absolute -right-5 top-4 hidden text-border-hover md:block"
                                        aria-hidden
                                    >
                                        →
                                    </span>
                                )}
                            </article>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};
