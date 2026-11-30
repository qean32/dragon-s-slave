import { BreadCrumbs, Card, GalleryCard, ImageGallery, Slider, Tag } from "@/component/ui";

export const Character = () => {

    const character = {
        name: 'Дворф-шаман',
        nameJp: 'Dwarf Shaman',
        kanji: '鉱人道士',
        gallery: [
            'https://i.pinimg.com/736x/21/9b/06/219b0629b165deda8510c01bc2ec3f4a.jpg',
            'https://i.pinimg.com/736x/21/9b/06/219b0629b165deda8510c01bc2ec3f4a.jpg',
            'https://shikimori.io/uploads/poster/characters/159323/main-8c7f91c1d11f577ea1342662a58317e1.webp',
            'https://i.pinimg.com/736x/21/9b/06/219b0629b165deda8510c01bc2ec3f4a.jpg',
            'https://i.pinimg.com/736x/21/9b/06/219b0629b165deda8510c01bc2ec3f4a.jpg',
            'https://i.pinimg.com/736x/21/9b/06/219b0629b165deda8510c01bc2ec3f4a.jpg',
            'https://i.pinimg.com/736x/21/9b/06/219b0629b165deda8510c01bc2ec3f4a.jpg',
            'https://i.pinimg.com/736x/21/9b/06/219b0629b165deda8510c01bc2ec3f4a.jpg',
            'https://i.pinimg.com/736x/21/9b/06/219b0629b165deda8510c01bc2ec3f4a.jpg',
        ],
        rating: 9.6,
        votes: 778,
        tags: ['Фэнтези', 'Приключения', 'Комедия'],
        description: 'Авантюрист серебряного ранга из расы дворфов. Вместе с членами своей группы, эльфийкой-лучникой и ящером-монахом, пришёл к Убийце Гоблинов за помощью в уничтожении гоблинов, бесчинствующих из-за возрождения Короля Демонов в землях эльфов. Постоянно подшучивает над Эльфийкой-лучникой.',
        author: 'Rendels',
        relatedAnime: [
            { id: 1, title: 'Убийца Гоблинов', type: 'TV Сериал', year: '2018', image: 'https://shikimori.io/uploads/poster/animes/35608/main-2b75c5b4b3f3f3f4b4f5f6f7f8f9f0f1.webp' },
            { id: 2, title: 'Убийца Гоблинов: Корона меча', type: 'Фильм', year: '2020', image: 'https://shikimori.io/uploads/poster/animes/40787/main-8c7f91c1d11f577ea1342662a58317e1.webp' },
            { id: 3, title: 'Убийца Гоблинов 2', type: 'TV Сериал', year: '2024', image: 'https://shikimori.io/uploads/poster/animes/52456/main-2b75c5b4b3f3f3f4b4f5f6f7f8f9f0f1.webp' },
            { id: 4, title: 'Убийца Гоблинов: Приключение', type: 'OVA', year: '2022', image: 'https://shikimori.io/uploads/poster/animes/48900/main-8c7f91c1d11f577ea1342662a58317e1.webp' },
        ]
    };

    return (
        <div className="min-h-dvh bg-dark p-4 font-sans text-smoke sm:p-6 lg:p-8 2xl:p-10">
            <div className="mx-auto w-full max-w-6xl 2xl:max-w-350">
                <BreadCrumbs items={[
                    { label: 'Главная', href: '/' },
                    { label: 'Персонажи', href: '/characters' },
                    { label: character.name },
                ]} />

                <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[280px_1fr] lg:gap-8 2xl:grid-cols-[340px_1fr] 2xl:gap-10">
                    <div className="flex flex-col gap-4">
                        <ImageGallery images={character.gallery} />

                        <div className="flex flex-wrap gap-2">
                            <button className="flex w-fit items-center justify-center gap-2 rounded-xl bg-magic px-4 py-3 text-sm font-bold text-white transition-opacity hover:opacity-90">*</button>
                            <button className="flex w-fit items-center justify-center gap-2 rounded-xl border border-smoke-border bg-dark-card px-4 py-3 text-sm font-bold text-smoke transition-colors hover:bg-dark-hover">*</button>
                            <button className="flex w-fit items-center justify-center gap-2 rounded-xl border border-smoke-border bg-dark-card px-4 py-3 text-sm font-bold text-dragon transition-colors hover:bg-dark-hover">*</button>
                        </div>
                    </div>

                    <div className="flex min-w-0 flex-col gap-6">
                        <header>
                            <h1 className="mb-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl 2xl:text-6xl">
                                {character.name}
                            </h1>
                            <p className="text-base text-smoke-dark sm:text-lg">{character.nameJp}</p>
                            <p className="mt-1 text-sm text-smoke-muted">{character.kanji}</p>
                        </header>

                        <div className="flex flex-col gap-2">
                            <div className="flex flex-wrap items-center gap-3">
                                <Tag className="flex items-center gap-1.5 border-dragon bg-dragon-soft text-smoke">{character.rating}</Tag>
                                <Tag>{character.votes} голосов</Tag>
                            </div>
                            <div className="flex flex-wrap items-center gap-3">
                                {character.tags.map((tag) => <Tag key={tag}>{tag}</Tag>)}
                            </div>
                        </div>

                        <section>
                            <h2 className="mb-3 text-xl font-bold text-white">Описание</h2>
                            <p className="text-[15px] leading-relaxed text-smoke-dark">{character.description}</p>
                        </section>

                        <Slider title="Галерея персонажа">
                            {character.gallery.map((image, index) => (
                                <GalleryCard key={index} image={image} alt={`${character.name} - ${index + 1}`} />
                            ))}
                        </Slider>

                        <Slider title="Связанное аниме">
                            {character.relatedAnime.map((anime) => (
                                <Card key={anime.id} {...anime} />
                            ))}
                        </Slider>

                        <div className="mt-4 flex w-fit items-center justify-end gap-2 text-sm text-smoke-muted">
                            Автор:{' '}
                            <span className="cursor-pointer text-magic-light hover:underline">{character.author}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
