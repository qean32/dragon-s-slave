import React from 'react';
import { useNavigate } from 'react-router-dom';
import { nameProject } from '@/config';
import { Logo } from '@/component/ui';

interface Props { }

export const LargeLogo: React.FC<Props> = () => {
    const navigate = useNavigate();

    return (
        <section className="flex w-full flex-col items-center justify-center py-24">
            <Logo size="icon-3xl" />
            <p className="mt-6 text-3xl text-platinum">{nameProject}</p>
            <p className="mt-2 max-w-md text-center text-text-secondary text-sm">
                Присоединяйтесь к авторам, которые уже создают свои миры.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button
                    type="button"
                    onClick={() => navigate('/register')}
                    className="rounded-xl bg-dragon px-6 py-3 text-sm font-semibold text-dragon-text-primary transition-colors hover:bg-dragon-hover"
                >
                    Создать аккаунт
                </button>
                <a
                    href="#"
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-xl border border-border-hover px-6 py-3 text-sm font-semibold text-text-primary transition-colors hover:border-dragon-magic hover:text-dragon-hover"
                >
                    Сообщество
                </a>
            </div>
        </section>
    );
};
