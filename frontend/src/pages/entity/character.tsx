import { Card, GalleryCard, Slider } from '@/component/ui';
import { Layout } from '@/component/core';
import { Credits, Description, Header, Left, Stats } from '@/component/ui/side';
import { characterType } from '@/model';
import { characterMock } from '@/config';

interface Props {
    character?: characterType;
}

export const Character = ({ character = characterMock }: Props) => {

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
                <Left entityId={character.id} images={[character.label, ...character.gallery]} />

                <div className="flex min-w-0 flex-col gap-6">
                    <Header data={character} />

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
                        {character.related.map((item) => (
                            <Card key={item.id} data={item} variant="slider" />
                        ))}
                    </Slider>

                    <Credits author={character.author} />
                </div>
            </div>
        </Layout>
    );
};
