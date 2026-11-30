import { Card } from '@/component/ui';
import { Title } from '@/component/ui/title';
import { FilterCatalog } from '@/component/widget';
import { Layout } from '@/component/core';

const MOCK_ANIME = [
    { id: 1, title: 'Убийца Гоблинов', type: 'TV Сериал', year: '2018', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoqaOp7Z_xQZp4kh8z1wphmPJZ4Dz5-MvhzvVa9Uw82mmpgrVhpKO8dbs&s=10' },
    { id: 2, title: 'Убийца Гоблинов: Корона меча', type: 'Фильм', year: '2020', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoqaOp7Z_xQZp4kh8z1wphmPJZ4Dz5-MvhzvVa9Uw82mmpgrVhpKO8dbs&s=10' },
    { id: 3, title: 'Убийца Гоблинов 2', type: 'TV Сериал', year: '2024', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoqaOp7Z_xQZp4kh8z1wphmPJZ4Dz5-MvhzvVa9Uw82mmpgrVhpKO8dbs&s=10' },
    { id: 4, title: 'Убийца Гоблинов: Приключение', type: 'OVA', year: '2022', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoqaOp7Z_xQZp4kh8z1wphmPJZ4Dz5-MvhzvVa9Uw82mmpgrVhpKO8dbs&s=10' },
];

export const Catalog = () => (
    <Layout
        breadcrumbs={[{ label: 'Главная', href: '/' }, { label: 'Каталог аниме' }]}
    >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <Title as="h1" size="xl" className="font-bold tracking-tight text-platinum">
                Каталог аниме
            </Title>

            <div className="text-sm font-medium text-text-secondary">
                Найдено <span className="font-semibold text-text-primary">9 639</span> аниме
                <span className="mx-2 text-border-hover">·</span>
                страница <span className="font-semibold text-text-primary">1</span> из{' '}
                <span className="font-semibold text-text-primary">482</span>
            </div>
        </div>

        <div className="flex flex-col gap-6 min-[900px]:flex-row min-[900px]:gap-8 min-[900px]:items-start">
            <div className="w-full shrink-0 min-[900px]:w-fit">
                <FilterCatalog className="min-[900px]:sticky min-[900px]:top-6" />
            </div>

            <div className="flex min-w-0 flex-1 flex-col gap-8">
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-5 min-[900px]:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
                    {MOCK_ANIME.map((anime) => (
                        <Card key={anime.id} {...anime} />
                    ))}
                </div>
            </div>
        </div>
    </Layout>
);
