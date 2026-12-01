import { useNavigate } from 'react-router-dom';
import { Layout } from '@/component/core';
import {
    BookIcon,
    ForgeIcon,
    LogoIcon,
    MapIcon,
    PersonIcon,
} from '@/assets/icon';
import { cn } from '@/lib/func';
import { Title } from '@/component/ui/title';

interface CreateItem {
    title: string;
    description: string;
    href: string;
    icon: React.ReactNode;
    accent: string;
}

const ITEMS: CreateItem[] = [
    {
        title: 'Персонаж',
        description: 'Герой, NPC или легендарная личность',
        href: '/create-character',
        icon: <PersonIcon />,
        accent: 'from-dragon-magic/20 to-transparent',
    },
    {
        title: 'Сущность',
        description: 'Фракция, бог, организация или раса',
        href: '/create-entity',
        icon: <BookIcon />,
        accent: 'from-magic/20 to-transparent',
    },
    {
        title: 'Предмет',
        description: 'Артефакт, оружие или редкий ресурс',
        href: '/create-item',
        icon: <ForgeIcon />,
        accent: 'from-dragon/20 to-transparent',
    },
    {
        title: 'Карта',
        description: 'Локация, подземелье или регион',
        href: '/create-map',
        icon: <MapIcon />,
        accent: 'from-smoke/20 to-transparent',
    },
    {
        title: 'Механика',
        description: 'Правило, система или способность мира',
        href: '/create-mechanics',
        icon: <LogoIcon className='transition duration-300' />,
        accent: 'from-magic-light/20 to-transparent',
    },
];

export const Hub = () => {
    const navigate = useNavigate();

    return (
        <Layout
            maxWidth="max-w-[1400px]"
            breadcrumbs={[
                { label: 'Главная', href: '/' },
                { label: 'Создание' },
            ]}
        >
            <div className="flex min-h-[calc(100dvh-12rem)] flex-col items-center justify-center py-10">
                <header className="mb-12 flex flex-col items-center gap-3 text-center">
                    <Title children={"Что создаём?"} size='xl' className='font-extrabold tracking-tight text-white sm:text-4xl min-[900px]:text-5xl 2xl:text-6xl' />
                    <p className="max-w-md text-sm text-smoke-muted sm:text-base">
                        Выберите тип контента, и мы поможем заполнить всё необходимое.
                    </p>
                </header>

                <div className="flex gap-5 flex-wrap justify-center">
                    {ITEMS.map((item) => (
                        <button
                            key={item.href}
                            type="button"
                            onClick={() => navigate(item.href)}
                            className={cn(
                                'group flex flex-col items-center justify-center gap-3 w-50 aspect-square rounded-2xl p-6',
                                'bg-dark-card/60 ring-1 ring-smoke-border backdrop-blur-sm icon-btn-container',
                                'transition-all duration-300 hover:-translate-y-1 hover:bg-dark-card hover:ring-dragon-magic/60',
                                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dragon-magic',
                            )}
                        >
                            {item.icon}
                            <h2 className="text-sm font-semibold text-white transition-colors group-hover:text-dragon-magic sm:text-base">
                                {item.title}
                            </h2>
                        </button>
                    ))}
                </div>
            </div>
        </Layout>
    );
};
