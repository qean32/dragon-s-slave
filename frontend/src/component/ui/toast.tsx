import { Logo } from '@/component/ui';

interface ToastProps {
    t: { id: string; visible: boolean };
    message: string;
}

export const Toast = ({ t, message }: ToastProps) => (
    <div
        className={`${t.visible ? 'animate-enter' : 'animate-leave'}
        pointer-events-auto z-50 flex w-full max-w-[calc(100vw-2rem)] items-center gap-3
        rounded-lg bg-dark p-3 shadow-lg
        sm:max-w-md sm:p-4`}
    >
        <Logo size="icon-md" className="shrink-0" />
        <p className="min-w-0 flex-1 wrap-break-word text-sm font-medium text-foreground">
            {message}
        </p>
    </div>
);
