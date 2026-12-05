import React from 'react';

const ITEMS = [
    'Конструктор персонажей и существ',
    'Бестиарий с характеристиками',
    'Экспорт в популярные системы',
    'Совместная работа над миром',
];

interface Props { }

export const ForAuthors: React.FC<Props> = () => {
    return (
        <section className="flex w-full justify-center py-16">
            <div className="grid w-8/12 gap-8 md:grid-cols-2">
                <div>
                    <p className="text-sm font-medium uppercase tracking-wider text-dragon-hover">Авторам</p>
                    <p className="mt-2 text-5xl tracking-tight text-platinum">
                        Всё для <span className="font-bold text-dragon">творца</span>
                    </p>
                    <p className="mt-3 text-lg text-text-secondary">
                        Инструменты, которые растут вместе с вашей кампанией.
                    </p>
                </div>
                <ul className="flex flex-col gap-3 self-center">
                    {ITEMS.map((t) => (
                        <li key={t} className="flex items-start gap-3 text-text-secondary">
                            <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-dragon" />
                            {t}
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
};
