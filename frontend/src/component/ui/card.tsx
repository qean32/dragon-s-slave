interface Props {
    title: string;
    type: string;
    year: string;
    image: string;
}

export const Card = ({ title, type, year, image }: Props) => (
    <div className="w-32 shrink-0 snap-start cursor-pointer group sm:w-35 2xl:w-40">
        <div className="relative mb-2 aspect-2/3 w-full overflow-hidden rounded-xl border border-smoke-border bg-dark-card">
            <img
                src={image}
                alt={title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
        </div>
        <h3 className="line-clamp-2 text-sm font-medium leading-tight text-smoke transition-colors group-hover:text-magic-light">
            {title}
        </h3>
        <p className="mt-1 text-xs text-smoke-muted">
            {type} • {year}
        </p>
    </div>
);
