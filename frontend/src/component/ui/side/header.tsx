import { cn } from '@/lib/func';

interface Props {
    name: string;
    nameJp?: string;
    kanji?: string;
    className?: string;
}

export const Header = ({ name, nameJp, kanji, className }: Props) => (
    <header className={cn(className)}>
        <h1 className="mb-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl min-[900px]:text-5xl 2xl:text-6xl">
            {name}
        </h1>
        {nameJp && <p className="text-base text-smoke-dark sm:text-lg">{nameJp}</p>}
        {kanji && <p className="mt-1 text-sm text-smoke-muted">{kanji}</p>}
    </header>
);
