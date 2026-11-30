import { Card, GalleryCard, Slider } from '@/component/ui';
import { Layout } from '@/component/core';
import { Credits, Description, Header, Left, Stats } from '@/component/ui/side';

export const Character = () => {
    const character = {
        id: 1,
        name: 'Дворф-шаман',
        nameJp: 'Dwarf Shaman',
        kanji: '鉱人道士',
        gallery: [
            'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoqaOp7Z_xQZp4kh8z1wphmPJZ4Dz5-MvhzvVa9Uw82mmpgrVhpKO8dbs&s=10',
            'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoqaOp7Z_xQZp4kh8z1wphmPJZ4Dz5-MvhzvVa9Uw82mmpgrVhpKO8dbs&s=10',
            'https://shikimori.io/uploads/poster/characters/159323/main-8c7f91c1d11f577ea1342662a58317e1.webp',
            'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoqaOp7Z_xQZp4kh8z1wphmPJZ4Dz5-MvhzvVa9Uw82mmpgrVhpKO8dbs&s=10',
        ],
        rating: 9.6,
        votes: 778,
        tags: ['Фэнтези', 'Приключения', 'Комедия'],
        description: 'Авантюрист серебряного ранга из расы дворфов. Вместе с членами своей группы, эльфийкой-лучникой и ящером-монахом, пришёл к Убийце Гоблинов за помощью в уничтожении гоблинов, бесчинствующих из-за возрождения Короля Демонов в землях эльфов. Постоянно подшучивает над Эльфийкой-лучникой.',
        author: 'Rendels',
        relatedAnime: [
            { id: 1, title: 'Убийца Гоблинов', type: 'TV Сериал', year: '2018', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoqaOp7Z_xQZp4kh8z1wphmPJZ4Dz5-MvhzvVa9Uw82mmpgrVhpKO8dbs&s=10' },
            { id: 2, title: 'Убийца Гоблинов: Корона меча', type: 'Фильм', year: '2020', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoqaOp7Z_xQZp4kh8z1wphmPJZ4Dz5-MvhzvVa9Uw82mmpgrVhpKO8dbs&s=10' },
            { id: 3, title: 'Убийца Гоблинов 2', type: 'TV Сериал', year: '2024', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoqaOp7Z_xQZp4kh8z1wphmPJZ4Dz5-MvhzvVa9Uw82mmpgrVhpKO8dbs&s=10' },
            { id: 4, title: 'Убийца Гоблинов: Приключение', type: 'OVA', year: '2022', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoqaOp7Z_xQZp4kh8z1wphmPJZ4Dz5-MvhzvVa9Uw82mmpgrVhpKO8dbs&s=10' },
        ],
    };

    return (
        <Layout
            maxWidth="max-w-[1400px]"
            breadcrumbs={[
                { label: 'Главная', href: '/' },
                { label: 'Персонажи', href: '/characters' },
                { label: character.name },
            ]}
        >
            <div className="grid grid-cols-1 gap-6 min-[900px]:grid-cols-[260px_1fr] min-[900px]:gap-8 2xl:grid-cols-[320px_1fr] 2xl:gap-10">
                <Left entityId={character.id} images={character.gallery} />

                <div className="flex min-w-0 flex-col gap-6">
                    <Header
                        name={character.name}
                        nameJp={character.nameJp}
                        kanji={character.kanji}
                    />

                    <Stats
                        rating={character.rating}
                        votes={character.votes}
                        tags={character.tags}
                    />

                    <Description description={character.description} />

                    <Slider title="Галерея">
                        {character.gallery.map((image, index) => (
                            <GalleryCard
                                key={index}
                                image={image}
                                alt={`${character.name} - ${index + 1}`}
                            />
                        ))}
                    </Slider>

                    <Slider title="Связанное">
                        {character.relatedAnime.map((anime) => (
                            <Card key={anime.id} {...anime} />
                        ))}
                    </Slider>

                    <Credits author={character.author} />
                </div>
            </div>
        </Layout>
    );
};
