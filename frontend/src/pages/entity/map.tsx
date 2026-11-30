import { Card, GalleryCard, Slider } from '@/component/ui';
import { Layout } from '@/component/core';
import { Credits, Description, Header, Stats } from '@/component/ui/side';
import { mapType } from '@/model';
import { mapMock } from '@/config';

interface Props {
    map?: mapType;
}

export const Map = ({ map = mapMock }: Props) => {

    return (
        <Layout
            maxWidth="max-w-[1400px]"
            breadcrumbs={[
                { label: 'Главная', href: '/' },
                { label: 'Персонажи', href: '/maps' },
                { label: map.name },
            ]}
        >
            <div className="min-[900px]:grid-cols-[260px_1fr] min-[900px]:gap-8 2xl:grid-cols-[320px_1fr] 2xl:gap-10">

                <div className="flex min-w-0 flex-col gap-6">
                    <Header data={map} />

                    <Stats
                        rating={map.rating}
                        votes={map.votes}
                        tags={map.tags}
                    />

                    <Description description={map.description} />

                    <Slider title="Галерея">
                        {map.gallery.map((image, index) => (
                            <GalleryCard
                                key={index}
                                image={image}
                                alt={`${map.name} - ${index + 1}`}
                            />
                        ))}
                    </Slider>

                    <Slider title="Связанное">
                        {map.related.map((map) => (
                            <Card key={map.id} data={map} variant="slider" />
                        ))}
                    </Slider>

                    <Credits author={map.author} />
                </div>
            </div>
        </Layout>
    );
};
