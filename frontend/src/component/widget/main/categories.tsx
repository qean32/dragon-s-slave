import React from 'react';
import { useNavigate } from 'react-router-dom';

const CATEGORIES = [
    { kind: 'character', label: 'Персонажи', count: '2 418' },
    { kind: 'entity', label: 'Существа', count: '1 204' },
    { kind: 'map', label: 'Карты', count: '876' },
    { kind: 'mechanics', label: 'Механики', count: '1 532' },
    { kind: 'item', label: 'Предметы', count: '3 609' },
];

interface Props { }

export const Categories: React.FC<Props> = () => {
    const navigate = useNavigate();

    return (
        <section className="flex w-full justify-center py-16">
            <div className="w-8/12">
                <p className="text-5xl tracking-tight text-platinum">
                    Пять <span className="font-bold text-dragon">стихий</span> контента
                </p>
                <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                    {CATEGORIES.map((c) => (
                        <button
                            key={c.kind}
                            type="button"
                            onClick={() => navigate(`/catalog?kind=${c.kind}`)}
                            className="group flex flex-col items-start gap-2 rounded-2xl border border-border bg-dark-primary p-5 text-left transition-colors hover:border-dragon-magic hover:bg-darkness"
                        >
                            <span className="text-sm font-semibold text-text-primary group-hover:text-dragon-hover">
                                {c.label}
                            </span>
                            <span className="text-xs text-text-muted">{c.count} работ</span>
                        </button>
                    ))}
                </div>
            </div>
        </section>
    );
};
