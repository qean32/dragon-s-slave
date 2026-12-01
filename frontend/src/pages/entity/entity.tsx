import { Card, GalleryCard, Slider } from '@/component/ui';
import { Layout } from '@/component/core';
import { Credits, Description, Header, Left, Stats } from '@/component/ui/side';
import { entityType } from '@/model';
import { entityMock } from '@/config';

interface Props {
    entity?: entityType;
}

export const Entity = ({ entity = entityMock }: Props) => {

    return (
        <Layout
            maxWidth="max-w-[1400px]"
            breadcrumbs={[
                { label: 'Главная', href: '/' },
                { label: 'Персонажи', href: '/entitys' },
                { label: entity.name },
            ]}
        >
            <div className="grid grid-cols-1 gap-6 min-[900px]:grid-cols-[260px_1fr] min-[900px]:gap-8 2xl:grid-cols-[320px_1fr] 2xl:gap-10">
                <Left entityId={entity.id} images={[entity.label, ...entity.gallery]} />

                <div className="flex min-w-0 flex-col gap-6">
                    <Header data={entity} />

                    <Stats
                        rating={entity.rating}
                        votes={entity.votes}
                        tags={entity.tags}
                    />

                    <Description description={entity.description} />

                    <Slider title="Галерея">
                        {entity.gallery.map((image, index) => (
                            <GalleryCard
                                key={index}
                                image={image}
                                alt={`${entity.name} - ${index + 1}`}
                            />
                        ))}
                    </Slider>

                    <Slider title="Связанное">
                        {entity.related.map((item) => (
                            <Card key={item.id} data={item} variant="slider" />
                        ))}
                    </Slider>

                    <Credits author={entity.author} />
                </div>
            </div>
        </Layout>
    );
};
