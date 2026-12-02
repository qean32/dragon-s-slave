import { characterType, entityType, itemType, mapType, mechanicsType, relatedListType } from "@/model";

export const tip = [
    'Общайтесь с командой — хорошая коммуникация важна для успеха.',
    'Знайте свою роль — используйте сильные стороны вашего персонажа.',
    'Планируйте заранее — думайте о тактике и возможных сценариях.',
    'Не бойтесь экспериментировать — иногда неожиданные идеи работают лучше.',
    'Следите за ресурсами — здоровье, заклятия, снаряжение.',
    'Внимательно слушайте ведущего — он расскажет важные детали и подсказки.',
    'Развивайте персонажа — выбирайте навыки и черты, которые дополняют команду.',
    'Не злоупотребляйте магией и мощными способностями — оставляйте их на важные моменты.',
    'Получайте удовольствие — игра создается для развлечения.',
    'Будьте терпеливы и уважайте других — командная игра важнее победы.',
]

export const entityMock: entityType = {
    label: "https://i.pinimg.com/736x/a2/24/06/a22406fdec0223f8795496b53dfed41f.jpg",
    kind: 'entity',
    id: 1,
    name: 'Убийца Гоблинов',
    description: 'Фэнтези-ранобэ Наоцугу Кагаю о приключениях Убийцы Гоблинов.',
    gallery: [
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoqaOp7Z_xQZp4kh8z1wphmPJZ4Dz5-MvhzvVa9Uw82mmpgrVhpKO8dbs&s=10',
        'https://shikimori.io/uploads/poster/animes/35608/main-2b75c5b4b3f3f3f4b4f5f6f7f8f9f0f1.webp',
    ],
    tags: ['Фэнтези', 'Приключения', 'Тёмное фэнтези'],
    rating: 8.9,
    votes: 12034,
    author: 'Naoatsu Kagayu',
    related: [],
};

export const characterMock: characterType = {
    label: "https://i.pinimg.com/736x/a2/24/06/a22406fdec0223f8795496b53dfed41f.jpg",
    kind: 'character',
    id: 1,
    name: 'Дворф-шаман',
    otherNames: ['Dwarf Shaman'],
    gallery: [
        'https://shikimori.io/uploads/poster/characters/159323/main-8c7f91c1d11f577ea1342662a58317e1.webp',
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoqaOp7Z_xQZp4kh8z1wphmPJZ4Dz5-MvhzvVa9Uw82mmpgrVhpKO8dbs&s=10',
    ],
    rating: 9.6,
    votes: 778,
    tags: ['Фэнтези', 'Приключения', 'Комедия'],
    description: `
        **Авантюрист серебряного ранга** из расы дворфов.
        
        ## Группа
        
        Вместе с членами своей группы:
        
        - эльфийка-лучник
        - ящер-монах
        - сам дворф-шаман
        
        ## Сюжет
        
        Пришёл к *Убийце Гоблинов* за помощью в уничтожении гоблинов, бесчинствующих из-за возрождения **Короля Демонов** в землях эльфов.
        
        > Постоянно подшучивает над Эльфийкой-лучникой.
        
        Подробнее: [Shikimori](https://shikimori.io)
`.trim(),
    author: 'Rendels',
    related: [entityMock, entityMock, entityMock, entityMock],
};

export const itemMock: itemType = {
    label: "https://i.pinimg.com/736x/a2/24/06/a22406fdec0223f8795496b53dfed41f.jpg",
    kind: 'item',
    id: 1,
    name: 'Меч Убийцы Гоблинов',
    description: 'Короткий меч, которым Убийца Гоблинов истребляет гоблинов.',
    gallery: [
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoqaOp7Z_xQZp4kh8z1wphmPJZ4Dz5-MvhzvVa9Uw82mmpgrVhpKO8dbs&s=10',
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoqaOp7Z_xQZp4kh8z1wphmPJZ4Dz5-MvhzvVa9Uw82mmpgrVhpKO8dbs&s=10',
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoqaOp7Z_xQZp4kh8z1wphmPJZ4Dz5-MvhzvVa9Uw82mmpgrVhpKO8dbs&s=10',
    ],
    tags: ['Оружие', 'Меч'],
    rating: 7.5,
    votes: 342,
    author: 'Rendels',
    related: [],
};

export const mapMock: mapType = {
    label: "https://i.pinimg.com/736x/a2/24/06/a22406fdec0223f8795496b53dfed41f.jpg",
    kind: 'map',
    id: 1,
    name: 'Пещера гоблинов',
    description: 'Подземная пещера, где обитают гоблины.',
    gallery: [
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoqaOp7Z_xQZp4kh8z1wphmPJZ4Dz5-MvhzvVa9Uw82mmpgrVhpKO8dbs&s=10',
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoqaOp7Z_xQZp4kh8z1wphmPJZ4Dz5-MvhzvVa9Uw82mmpgrVhpKO8dbs&s=10',
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoqaOp7Z_xQZp4kh8z1wphmPJZ4Dz5-MvhzvVa9Uw82mmpgrVhpKO8dbs&s=10',
    ],
    tags: ['Пещера', 'Подземелье'],
    rating: 6.8,
    votes: 128,
    author: 'Rendels',
    related: [],
};

export const mechanicsMock: mechanicsType = {
    label: "https://i.pinimg.com/736x/a2/24/06/a22406fdec0223f8795496b53dfed41f.jpg",
    kind: 'mechanics',
    id: 1,
    gallery: [
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoqaOp7Z_xQZp4kh8z1wphmPJZ4Dz5-MvhzvVa9Uw82mmpgrVhpKO8dbs&s=10',
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoqaOp7Z_xQZp4kh8z1wphmPJZ4Dz5-MvhzvVa9Uw82mmpgrVhpKO8dbs&s=10',
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoqaOp7Z_xQZp4kh8z1wphmPJZ4Dz5-MvhzvVa9Uw82mmpgrVhpKO8dbs&s=10',
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoqaOp7Z_xQZp4kh8z1wphmPJZ4Dz5-MvhzvVa9Uw82mmpgrVhpKO8dbs&s=10',
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoqaOp7Z_xQZp4kh8z1wphmPJZ4Dz5-MvhzvVa9Uw82mmpgrVhpKO8dbs&s=10',
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoqaOp7Z_xQZp4kh8z1wphmPJZ4Dz5-MvhzvVa9Uw82mmpgrVhpKO8dbs&s=10',
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoqaOp7Z_xQZp4kh8z1wphmPJZ4Dz5-MvhzvVa9Uw82mmpgrVhpKO8dbs&s=10',
    ],
    name: 'Система рангов',
    description: 'Авантюристы делятся на ранги: медный, серебряный, золотой и т.д.',
    tags: ['Ранги', 'Прогрессия'],
    rating: 8.0,
    votes: 456,
    author: 'Rendels',
    related: [],
};

export const relatedMock: relatedListType = [
    { ...characterMock, id: 2, name: 'Убийца Гоблинов' },
    { ...entityMock, id: 3 },
    { ...itemMock, id: 4 },
    { ...mapMock, id: 5 },
    { ...mechanicsMock, id: 6 },
];

export const MockData = [
    { value: 'any', label: 'Любой' },
    { value: 'tv', label: 'ТВ' },
    { value: 'movie', label: 'Фильм' },
    { value: 'ova', label: 'OVA' },
    { value: 'ona', label: 'ONA' },
    { value: 'special', label: 'Спецвыпуск' },
];

export const MockData2 = [
    { value: 'any', label: 'Любой' },
    { value: 'ongoing', label: 'Онгоинг' },
    { value: 'released', label: 'Вышел' },
    { value: 'announced', label: 'Анонс' },
];
