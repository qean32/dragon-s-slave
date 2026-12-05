import { Layout } from '@/component/core';
import { ProfileHeader, ProfileWorks } from '@/component/ui/profile';
import { cards } from '@/config';
import type { User } from '@/model';

export const MOCK_USER: User = {
    id: 1,
    name: 'Nicolas Cage',
    email: '',
    bio: 'Разработчик миров, автор механик и персонажей. Люблю тёмное фэнтези и сложные системы.',
    role: 'author',
};

export const MOCK_WORKS = cards;

export const Profile = () => (
    <Layout
        breadcrumbs={[
            { label: 'Главная', href: '/' },
            { label: 'Профиль', href: '/profile' },
        ]}
    >
        <ProfileHeader
            user={MOCK_USER}
            isOwner
            stats={{ works: MOCK_WORKS.length }}
        />

        <ProfileWorks works={MOCK_WORKS} className="mt-6 sm:mt-8" />
    </Layout>
);
