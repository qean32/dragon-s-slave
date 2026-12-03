import {
    Carousel,
    MainBanner,
    ForAuthors,
    ForMasters,
    HowItWorks,
    Categories,
    LargeLogo,
    FeaturedAuthors,
} from '@/component/widget/main';

export const Main = () => {
    return (
        <main>
            <MainBanner />
            <Carousel />
            <ForAuthors />
            <ForMasters />
            <HowItWorks />
            <Categories />
            <LargeLogo />
            <FeaturedAuthors />
        </main>
    );
};
