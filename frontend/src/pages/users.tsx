import { useMemo, useState } from 'react';
import { Layout } from '@/component/core';
import { Title } from '@/component/ui/title';
import { ControlledSearch } from '@/component/ui';
import { DynamicPagination } from '@/component/core';
import { cn } from '@/lib/func';
import type { User } from '@/model';

export const Users = () => {
    const [search, setSearch] = useState('');

    const param = useMemo(
        () => ({ search, skip: 0, take: 12 }),
        [search],
    );

    return (
        <Layout
            breadcrumbs={[
                { label: 'Главная', href: '/' },
                { label: 'Пользователи' },
            ]}
        >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <Title
                    as="h1"
                    size="xl"
                    className="font-bold tracking-tight text-platinum"
                >
                    Пользователи
                </Title>
            </div>

            <div className="mt-4">
                <ControlledSearch value={search} setValue={setSearch} />
            </div>

            <DynamicPagination
                key={search}
                className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 transition duration-1000"
                fn={fetchUsers}
                param={param}
                renderItem={(user: User) => <UserCard user={user} />}
            />
        </Layout>
    );
};

const UserCard = ({ user, index = 0 }) => {
    const initial = user.name?.trim().charAt(0).toUpperCase() || '?';

    return (
        <div
            style={{ animationDelay: `${index * 60}ms` }}
            className={cn(
                'animate-fade-up flex items-start gap-4 rounded-2xl bg-darkness p-4',
                'transition-colors hover:bg-dark-primary',
            )}
        >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-border-hover">
                <span className="text-lg font-semibold text-text-secondary">
                    {initial}
                </span>
            </div>

            <div className="flex min-w-0 flex-1 flex-col gap-1">
                <span className="truncate text-sm font-semibold text-platinum">
                    {user.name}
                </span>
                <span className="truncate text-xs text-text-secondary">
                    {user.email}
                </span>
                {user.bio && (
                    <p className="mt-1 line-clamp-2 text-xs text-smoke-muted">
                        {user.bio}
                    </p>
                )}
                {user.role && (
                    <span className="mt-1 inline-block w-fit rounded-full bg-border-hover px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-text-secondary">
                        {user.role}
                    </span>
                )}
            </div>
        </div>
    );
};

const ALL_USERS: User[] = [
    { id: 1, name: 'Nicolas Cage', email: 'nicolas@example.com', bio: 'Разработчик миров и механик.', role: 'author' },
    { id: 2, name: 'Rendels', email: 'rendels@example.com', bio: 'Автор персонажей и карт.', role: 'author' },
    { id: 3, name: 'Ada Lovelace', email: 'ada@example.com', bio: 'Люблю сложные системы.', role: 'editor' },
    { id: 4, name: 'John Doe', email: 'john@example.com', bio: '', role: 'user' },
];

const fetchUsers = ({ search, skip, take }: { search: string; skip: number; take: number }) => {
    return { limit: ALL_USERS.length, data: ALL_USERS };
};
