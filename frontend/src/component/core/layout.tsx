import { Background, BreadCrumbs } from '@/component/ui';

export const Layout = ({ children, breadcrumbs, maxWidth = 'max-w-[1600px]' }) => (
    <div className="min-h-dvh bg-dark p-4 font-sans text-smoke sm:p-6 lg:p-8 2xl:p-10" style={{ paddingTop: "20px" }}>
        <Background />
        <div className={`mx-auto w-full ${maxWidth} flex flex-col gap-8`}>
            {breadcrumbs && <BreadCrumbs items={breadcrumbs} />}
            {children}
        </div>
    </div>
);
