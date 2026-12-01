import { useLocation, useNavigate } from 'react-router-dom';
import { Logo } from '@/component/ui';
import { cn } from '@/lib/func';
import { SidebarItem } from './sidebar-item';
import { BookIcon, CommunityIcon, HomeIcon, LogoIcon, PersonIcon } from '@/assets/icon';
import { useBack } from '@/lib/hook';

interface Props {
    className?: string;
}

export const Sidebar = ({ className }: Props) => {
    const navigate = useNavigate();
    const { pathname } = useLocation();
    const goBack = useBack()

    const isActive = (path: string) =>
        path === '/' ? pathname === '/' : pathname.startsWith(path);

    return (
        <aside
            className={cn(
                'fixed left-0 top-0 z-40 flex h-dvh w-16 flex-col items-center',
                'gap-2 bg-darkness px-2 py-4',
                className,
            )}
        >
            <div className="mb-4">
                <Logo size="icon-md" />
            </div>

            <nav
                className="flex min-h-0 w-full flex-1 flex-col items-center gap-2 scrollbar-none"
                aria-label="Основная навигация"
            >
                <SidebarItem
                    icon={
                        <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="transition-transform duration-200 group-hover:-translate-x-0.5"
                        >
                            <path d="M19 12H5M12 19l-7-7 7-7" />
                        </svg>
                    }
                    label="Назад"
                    onClick={() => goBack()}
                />
                <SidebarItem
                    icon={<HomeIcon />}
                    label="Главная"
                    onClick={() => navigate('/')}
                    active={isActive('/')}
                />
                <SidebarItem
                    icon={<BookIcon />}
                    label="Каталог"
                    onClick={() => navigate('/catalog')}
                    active={isActive('/catalog')}
                />

                -

                <SidebarItem
                    icon={<CommunityIcon />}
                    label="auth"
                    onClick={() => navigate('/auth')}
                    active={isActive('/auth')}
                />
                <SidebarItem
                    icon={<LogoIcon />}
                    label="test"
                    onClick={() => navigate('/test')}
                    active={isActive('/test')}
                />
                -
                <SidebarItem
                    icon={<PersonIcon />}
                    label="персонаж"
                    onClick={() => navigate('/create-character')}
                    active={isActive('/create-character')}
                />
                <SidebarItem
                    icon={<PersonIcon />}
                    label="сущесвто"
                    onClick={() => navigate('/create-entity')}
                    active={isActive('/create-entity')}
                />
                <SidebarItem
                    icon={<PersonIcon />}
                    label="карта"
                    onClick={() => navigate('/create-map')}
                    active={isActive('/create-map')}
                />
                <SidebarItem
                    icon={<PersonIcon />}
                    label="обьект"
                    onClick={() => navigate('/create-item')}
                    active={isActive('/create-item')}
                />
                <SidebarItem
                    icon={<PersonIcon />}
                    label="механика"
                    onClick={() => navigate('/create-mechanics')}
                    active={isActive('/create-mechanics')}
                />
            </nav>

            <div className="flex shrink-0 flex-col items-center gap-2">
                <SidebarItem
                    icon={<LogoIcon />}
                    label="Настройки"
                />
            </div>
        </aside>
    );
};
