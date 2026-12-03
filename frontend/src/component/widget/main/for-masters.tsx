import React from 'react';

const ITEMS = [
    'Интерактивные карты с токенами',
    'Заметки мастера и таймлайн',
    'Генератор случайных событий',
    'Быстрый поиск по каталогу',
];

interface Props { }

export const ForMasters: React.FC<Props> = () => {
    return (
        <section className="flex w-full justify-center py-16">
            <div className="grid w-8/12 gap-8 md:grid-cols-2">
                <ul className="order-2 flex flex-col gap-3 self-center md:order-1">
                    {ITEMS.map((t) => (
                        <li key={t} className="flex items-start gap-3 text-text-secondary">
                            <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-dragon" />
                            {t}
                        </li>
                    ))}
                </ul>
                <div className="order-1 md:order-2 md:text-right">
                    <p className="text-sm font-medium uppercase tracking-wider text-dragon-hover">Мастерам</p>
                    <p className="mt-2 text-5xl font-bold tracking-tight text-platinum">
                        Ведите <span className="text-dragon">игру</span>
                    </p>
                    <p className="mt-3 text-lg text-text-secondary">
                        Всё, чтобы держать темп и не терять детали.
                    </p>
                </div>
            </div>
        </section>
    );
};
