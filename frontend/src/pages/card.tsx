import { Card as CardItem, GalleryCard, Slider } from '@/component/ui';
import { Layout } from '@/component/core';
import { Credits, Description, Header, Left, Stats } from '@/component/ui/side';
import type { Card as CardModel } from '@/model';
import { cards } from '@/config';

interface Props {
    card?: CardModel;
}

export const Card = ({ card = cards[1] }: Props) => {
    const gallery = card.gallery ?? [];
    const related = card.related ?? [];

    const rating = card.Attributes?.rating as number | undefined;
    const votes = card.Attributes?.votes as number | undefined;

    return (
        <Layout
            maxWidth="max-w-[1400px]"
            breadcrumbs={[
                { label: 'Главная', href: '/' },
                { label: 'Персонажи', href: '/cards' },
                { label: card.name },
            ]}
        >
            <div className="grid grid-cols-1 gap-6 min-[900px]:grid-cols-[260px_1fr] min-[900px]:gap-8 2xl:grid-cols-[320px_1fr] 2xl:gap-10">
                <Left
                    entityId={card.id}
                    images={[card.label, ...gallery]}
                />

                <div className="flex min-w-0 flex-col gap-6">
                    <Header data={card} />

                    <Stats
                        rating={rating}
                        votes={votes}
                        tags={card.tags ?? []}
                    />

                    <Description description={card.description} />

                    {gallery.length > 0 && (
                        <Slider title="Галерея">
                            {gallery.map((image, index) => (
                                <GalleryCard
                                    key={index}
                                    image={image}
                                    alt={`${card.name} - ${index + 1}`}
                                />
                            ))}
                        </Slider>
                    )}

                    {related.length > 0 && (
                        <Slider title="Связанное">
                            {related.map((item) => (
                                <CardItem key={item.id} data={item} variant="slider" />
                            ))}
                        </Slider>
                    )}

                    {card.author && (
                        <Credits author={card.author.name} />
                    )}
                </div>
            </div>
        </Layout>
    );
};
