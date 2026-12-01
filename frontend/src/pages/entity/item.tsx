import { Card, GalleryCard, Slider } from '@/component/ui';
import { Layout } from '@/component/core';
import { Credits, Description, Header, Left, Stats } from '@/component/ui/side';
import { itemType } from '@/model';
import { itemMock } from '@/config';

interface Props {
    item?: itemType;
}

export const Item = ({ item = itemMock }: Props) => {

    return (
        <Layout
            maxWidth="max-w-[1400px]"
            breadcrumbs={[
                { label: 'Главная', href: '/' },
                { label: 'Персонажи', href: '/items' },
                { label: item.name },
            ]}
        >
            <div className="grid grid-cols-1 gap-6 min-[900px]:grid-cols-[260px_1fr] min-[900px]:gap-8 2xl:grid-cols-[320px_1fr] 2xl:gap-10">
                <Left entityId={item.id} images={[item.label, ...item.gallery]} />

                <div className="flex min-w-0 flex-col gap-6">
                    <Header data={item} />

                    <Stats
                        rating={item.rating}
                        votes={item.votes}
                        tags={item.tags}
                    />

                    <Description description={item.description} />

                    <Slider title="Галерея">
                        {item.gallery.map((image, index) => (
                            <GalleryCard
                                key={index}
                                image={image}
                                alt={`${item.name} - ${index + 1}`}
                            />
                        ))}
                    </Slider>

                    <Slider title="Связанное">
                        {item.related.map((item) => (
                            <Card key={item.id} data={item} variant="slider" />
                        ))}
                    </Slider>

                    <Credits author={item.author} />
                </div>
            </div>
        </Layout>
    );
};
