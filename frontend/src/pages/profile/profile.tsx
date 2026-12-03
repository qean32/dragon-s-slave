import { Layout } from '@/component/core';
import { ProfileHeader, ProfileWorks } from '@/component/ui/profile';
import { characterMock, entityMock, itemMock, mapMock, mechanicsMock } from '@/config';
import { userType } from '@/model';

export const MOCK_USER: userType = {
    name: 'Nicolas Cage',
    email: "",
    id: 1,
    bio: 'Разработчик миров, автор механик и персонажей. Люблю тёмное фэнтези и сложные системы.',
    stats: {
        works: 42,
    },
};

export const MOCK_WORKS = [
    entityMock,
    characterMock,
    mechanicsMock,
    mapMock,
    itemMock,
];

export const Profile = () => (
    <Layout
        breadcrumbs={[
            { label: 'Главная', href: '/' },
            { label: 'Профиль', href: '/profile' },
        ]}
    >
        <ProfileHeader user={MOCK_USER} isOwner />

        <ProfileWorks works={MOCK_WORKS} className="mt-6 sm:mt-8" />
    </Layout>
);
