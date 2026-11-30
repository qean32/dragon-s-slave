interface Props {
    title: string;
    type: string;
    year: string;
    image: string;
}

export const Card = ({ title, type, year, image }: Props) => (
    <div className="group w-full cursor-pointer">
        <div className="relative mb-2 aspect-2/3 w-full overflow-hidden rounded-xl bg-dark-card">
            <img
                src={image}
                alt={title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-300"
            />
        </div>
        <h3 className="line-clamp-2 text-sm font-medium leading-tight text-smoke transition-colors group-hover:text-magic-light md:text-base">
            {title}
        </h3>
        <p className="mt-1 text-xs text-smoke-muted md:text-sm">
            {type} • {year}
        </p>
    </div>
);
