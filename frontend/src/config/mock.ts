import { Card } from "@/model";

const now = new Date().toISOString();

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

export const cards: Card[] = [
    {
        id: 1,
        categoryId: 1,
        subCategoryId: 1,
        authorId: 1,
        Attributes: { kind: 'entity', rating: 8.9, votes: 12034 },
        name: 'Убийца Гоблинов',
        subtitle: 'Фэнтези · Приключения',
        description: 'Фэнтези-ранобэ Наоцугу Кагаю о приключениях Убийцы Гоблинов.',
        label: 'https://i.pinimg.com/736x/a2/24/06/a22406fdec0223f8795496b53dfed41f.jpg',
        gallery: [
            'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoqaOp7Z_xQZp4kh8z1wphmPJZ4Dz5-MvhzvVa9Uw82mmpgrVhpKO8dbs&s=10',
            'https://shikimori.io/uploads/poster/animes/35608/main-2b75c5b4b3f3f3f4b4f5f6f7f8f9f0f1.webp',
        ],
        tags: [
            { id: 1, name: 'Фэнтези' },
            { id: 2, name: 'Приключения' },
            { id: 3, name: 'Тёмное фэнтези' },
        ],
        related: null,
        createdAt: now,
        updatedAt: now,
    },
    {
        id: 2,
        categoryId: 2,
        subCategoryId: 2,
        authorId: 1,
        Attributes: { kind: 'character', rating: 9.6, votes: 778, otherNames: ['Dwarf Shaman'] },
        name: 'Дворф-шаман',
        subtitle: 'Dwarf Shaman',
        description: `Авантюрист серебряного ранга из расы дворфов. Вместе с членами своей группы: эльфийка-лучник, ящер-монах, сам дворф-шаман. Пришёл к Убийце Гоблинов за помощью в уничтожении гоблинов, бесчинствующих из-за возрождения Короля Демонов в землях эльфов. Постоянно подшучивает над Эльфийкой-лучникой. Подробнее: https://shikimori.io`,
        label: 'https://i.pinimg.com/736x/a2/24/06/a22406fdec0223f8795496b53dfed41f.jpg',
        gallery: [
            'https://shikimori.io/uploads/poster/characters/159323/main-8c7f91c1d11f577ea1342662a58317e1.webp',
            'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoqaOp7Z_xQZp4kh8z1wphmPJZ4Dz5-MvhzvVa9Uw82mmpgrVhpKO8dbs&s=10',
        ],
        tags: [
            { id: 1, name: 'Фэнтези' },
            { id: 2, name: 'Приключения' },
            { id: 4, name: 'Комедия' },
        ],
        author: { name: "Zxccursed", bio: "", email: "zxc@Zxc.zxc", id: 1, role: "user" },
        related: null,
        createdAt: now,
        updatedAt: now,
    },
    {
        id: 3,
        categoryId: 3,
        subCategoryId: 3,
        authorId: 1,
        Attributes: { kind: 'item', rating: 7.5, votes: 342 },
        name: 'Меч Убийцы Гоблинов',
        subtitle: 'Оружие · Меч',
        description: 'Короткий меч, которым Убийца Гоблинов истребляет гоблинов.',
        label: 'https://i.pinimg.com/736x/a2/24/06/a22406fdec0223f8795496b53dfed41f.jpg',
        gallery: [
            'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoqaOp7Z_xQZp4kh8z1wphmPJZ4Dz5-MvhzvVa9Uw82mmpgrVhpKO8dbs&s=10',
        ],
        tags: [
            { id: 5, name: 'Оружие' },
            { id: 6, name: 'Меч' },
        ],
        related: null,
        createdAt: now,
        updatedAt: now,
    },
    {
        id: 4,
        categoryId: 4,
        subCategoryId: 4,
        authorId: 1,
        Attributes: { kind: 'map', rating: 6.8, votes: 128 },
        name: 'Пещера гоблинов',
        subtitle: 'Пещера · Подземелье',
        description: 'Подземная пещера, где обитают гоблины.',
        label: 'https://i.pinimg.com/736x/a2/24/06/a22406fdec0223f8795496b53dfed41f.jpg',
        gallery: [
            'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoqaOp7Z_xQZp4kh8z1wphmPJZ4Dz5-MvhzvVa9Uw82mmpgrVhpKO8dbs&s=10',
        ],
        tags: [
            { id: 7, name: 'Пещера' },
            { id: 8, name: 'Подземелье' },
        ],
        related: null,
        createdAt: now,
        updatedAt: now,
    },
    {
        id: 5,
        categoryId: 5,
        subCategoryId: 5,
        authorId: 1,
        Attributes: { kind: 'mechanics', rating: 8.0, votes: 456 },
        name: 'Система рангов',
        subtitle: 'Ранги · Прогрессия',
        description: 'Авантюристы делятся на ранги: медный, серебряный, золотой и т.д.',
        label: 'https://i.pinimg.com/736x/a2/24/06/a22406fdec0223f8795496b53dfed41f.jpg',
        gallery: [
            'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoqaOp7Z_xQZp4kh8z1wphmPJZ4Dz5-MvhzvVa9Uw82mmpgrVhpKO8dbs&s=10',
        ],
        tags: [
            { id: 9, name: 'Ранги' },
            { id: 10, name: 'Прогрессия' },
        ],
        related: null,
        createdAt: now,
        updatedAt: now,
    },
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
