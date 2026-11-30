import { Card, BreadCrumbs } from '@/component/ui';
import { Title } from '@/component/ui/title';
import { FilterCatalog } from '@/component/widget';

const MOCK_ANIME = [
    { id: 1, title: 'Убийца Гоблинов', type: 'TV Сериал', year: '2018', image: 'https://shikimori.io/uploads/poster/animes/35608/main-2b75c5b4b3f3f3f4b4f5f6f7f8f9f0f1.webp' },
    { id: 2, title: 'Убийца Гоблинов: Корона меча', type: 'Фильм', year: '2020', image: 'https://shikimori.io/uploads/poster/animes/40787/main-8c7f91c1d11f577ea1342662a58317e1.webp' },
    { id: 3, title: 'Убийца Гоблинов 2', type: 'TV Сериал', year: '2024', image: 'https://shikimori.io/uploads/poster/animes/52456/main-2b75c5b4b3f3f3f4b4f5f6f7f8f9f0f1.webp' },
    { id: 4, title: 'Убийца Гоблинов: Приключение', type: 'OVA', year: '2022', image: 'https://shikimori.io/uploads/poster/animes/48900/main-8c7f91c1d11f577ea1342662a58317e1.webp' },
]

export const Catalog = () => {
    return (
        <div className="min-h-screen bg-dark text-text-primary">
            <div className="mx-auto flex max-w-[1600px] flex-col gap-8 px-6 py-10 lg:px-12">
                <BreadCrumbs items={[{ label: 'Главная', href: '/' }, { label: 'Каталог аниме' }]} />

                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div className="flex items-center gap-3">
                        <Title children={"Каталог аниме"} className='font-bold tracking-tight text-platinum sm:text-4xl' as='h1' />
                    </div>

                    <div className="text-sm font-medium text-text-secondary">
                        Найдено <span className="text-text-primary font-semibold">9 639</span> аниме
                        <span className="mx-2 text-border-hover">·</span>
                        страница <span className="text-text-primary font-semibold">1</span> из <span className="text-text-primary font-semibold">482</span>
                    </div>
                </div>

                <div className="flex gap-8 flex-row lg:items-start">

                    <div className="shrink-0 w-fit">
                        <FilterCatalog className="sticky top-6" />
                    </div>

                    <div className="flex flex-1 flex-col gap-8">
                        <div className="grid gap-5 sm:grid-cols-1 md:grid-cols-1 xl:grid-cols-4">
                            {MOCK_ANIME.map((anime, idx) => (
                                <Card key={idx} {...anime} />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
