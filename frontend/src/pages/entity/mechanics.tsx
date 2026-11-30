import { Card, GalleryCard, Slider } from '@/component/ui';
import { Layout } from '@/component/core';
import { Credits, Description, Header, Stats } from '@/component/ui/side';
import { mechanicsType } from '@/model';
import { mechanicsMock } from '@/config';

interface Props {
    mechanics?: mechanicsType;
}

export const Mechanics = ({ mechanics = mechanicsMock }: Props) => {

    return (
        <Layout
            maxWidth="max-w-[1400px]"
            breadcrumbs={[
                { label: 'Главная', href: '/' },
                { label: 'Персонажи', href: '/mechanicss' },
                { label: mechanics.name },
            ]}
        >
            <div className="min-[900px]:grid-cols-[260px_1fr] min-[900px]:gap-8 2xl:grid-cols-[320px_1fr] 2xl:gap-10">
                <div className=""></div>

                <div className="flex min-w-0 flex-col gap-6">
                    <Header data={mechanics} />

                    <Stats
                        rating={mechanics.rating}
                        votes={mechanics.votes}
                        tags={mechanics.tags}
                    />

                    <Description description={mechanics.description} />

                    <Slider title="Галерея">
                        {mechanics.gallery.map((image, index) => (
                            <GalleryCard
                                key={index}
                                image={image}
                                alt={`${mechanics.name} - ${index + 1}`}
                            />
                        ))}
                    </Slider>

                    <Slider title="Связанное">
                        {mechanics.related.map((mechanics) => (
                            <Card key={mechanics.id} data={mechanics} variant="slider" />
                        ))}
                    </Slider>

                    <Credits author={mechanics.author} />
                </div>
            </div>
        </Layout>
    );
};
