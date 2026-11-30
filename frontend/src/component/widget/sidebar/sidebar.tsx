import { useLocation, useNavigate } from 'react-router-dom';
import { Logo } from '@/component/ui';
import { cn } from '@/lib/func';
import { SidebarItem } from './sidebar-item';
import { BookIcon, CommunityIcon, HomeIcon, LogoIcon, PersonIcon } from '@/assets/icon';

interface Props {
    className?: string;
}

export const Sidebar = ({ className }: Props) => {
    const navigate = useNavigate();
    const { pathname } = useLocation();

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
                    onClick={() => navigate('/character/1')}
                    active={isActive('/character/1')}
                />
                <SidebarItem
                    icon={<PersonIcon />}
                    label="сущесвто"
                    onClick={() => navigate('/entity/1')}
                    active={isActive('/entity/1')}
                />
                <SidebarItem
                    icon={<PersonIcon />}
                    label="карта"
                    onClick={() => navigate('/map/1')}
                    active={isActive('/map/1')}
                />
                <SidebarItem
                    icon={<PersonIcon />}
                    label="обьект"
                    onClick={() => navigate('/item/1')}
                    active={isActive('/item/1')}
                />
                <SidebarItem
                    icon={<PersonIcon />}
                    label="механика"
                    onClick={() => navigate('/mechanics/1')}
                    active={isActive('/mechanics/1')}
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
