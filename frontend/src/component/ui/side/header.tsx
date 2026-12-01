import { cn } from '@/lib/func';
import type { relatedType } from '@/model';

interface Props {
    data: relatedType;
    className?: string;
}

export const Header = ({ data, className }: Props) => {
    const { name, subtitle, extra } = mapHeader(data);

    return (
        <header className={cn(className)}>
            <h1 className="mb-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl min-[900px]:text-5xl 2xl:text-6xl">
                {name}
            </h1>
            {subtitle && (
                <p className="text-base text-smoke-dark sm:text-lg">{subtitle}</p>
            )}
            {extra && (
                <p className="mt-1 text-sm text-smoke-muted">{extra}</p>
            )}
        </header>
    );
};

function mapHeader(data: relatedType): {
    name: string;
    subtitle?: string;
    extra?: string;
} {
    switch (data.kind) {
        case 'character': {
            const [primaryOther, ...restOther] = data.otherNames;
            return {
                name: data.name,
                subtitle: primaryOther,
                extra: restOther.length > 0 ? restOther.join(' · ') : undefined,
            };
        }
        case 'entity':
        case 'item':
        case 'map':
            return {
                name: data.name,
                subtitle: undefined,
                extra: undefined,
            };
        case 'mechanics':
            return {
                name: data.name,
                subtitle: undefined,
                extra: undefined,
            };
        default: {
            const _exhaustive: never = data;
            return _exhaustive;
        }
    }
}
