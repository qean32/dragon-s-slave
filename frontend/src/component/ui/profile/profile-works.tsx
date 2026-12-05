import { Card } from '@/component/ui';
import { FilterCatalog } from '@/component/widget';
import { cn } from '@/lib/func';
import type { Card as CardModel } from '@/model';

interface Props {
    works: CardModel[];
    total?: number;
    className?: string;
}

export const ProfileWorks = ({ works, total, className }: Props) => (
    <section className={cn('flex flex-col gap-4', className)}>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="text-sm font-medium text-text-secondary pl-1">
                Найдено{' '}
                <span className="font-semibold text-text-primary">
                    {total ?? works.length}
                </span>{' '}
                работ
            </div>
        </div>

        <div className="flex flex-col gap-6 min-[900px]:flex-row min-[900px]:items-start min-[900px]:gap-8">
            <div className="w-full shrink-0 min-[900px]:w-fit">
                <FilterCatalog className="min-[900px]:sticky min-[900px]:top-6" />
            </div>

            <div className="flex min-w-0 flex-1 flex-col gap-8">
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-5 min-[900px]:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
                    {works.map((item) => (
                        <Card key={item.id} data={item} />
                    ))}
                </div>
            </div>
        </div>
    </section>
);
