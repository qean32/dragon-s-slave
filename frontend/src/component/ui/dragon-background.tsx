import { cn } from '@/lib/func';

interface Props {
    className?: string;
}

export const DragonBackground = ({ className }: Props) => (
    <div
        className={cn('pointer-events-none absolute inset-0 z-0 overflow-hidden', className)}
        aria-hidden
    >
        {/* Свечение */}
        <div className="absolute left-1/2 top-0 h-150 w-150 -translate-x-1/2 rounded-full bg-dragon-magic/15 blur-[120px]" />

        {/* Большой дракон справа сверху */}
        <svg
            viewBox="0 0 800 600"
            className="absolute -right-10 top-0 h-138 w-188 opacity-25"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <defs>
                <linearGradient id="dragonGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#B32D2D" />
                    <stop offset="100%" stopColor="#4a0a0a" />
                </linearGradient>
            </defs>

            <path
                d="M620 80 C 640 60, 680 60, 700 90 C 720 120, 710 150, 690 170
                   C 700 180, 720 185, 730 210 C 735 225, 720 230, 705 225
                   C 690 240, 670 250, 660 275 C 650 300, 660 330, 640 350
                   C 620 370, 590 360, 580 340 C 570 320, 580 300, 560 290
                   C 540 280, 520 295, 510 280 C 500 265, 520 250, 540 245
                   C 520 230, 500 210, 510 190 C 520 170, 550 170, 560 150
                   C 570 130, 590 100, 620 80 Z"
                fill="url(#dragonGrad)"
            />
            <path d="M660 100 L 690 40 L 680 100 Z" fill="url(#dragonGrad)" />
            <path d="M690 110 L 730 60 L 705 115 Z" fill="url(#dragonGrad)" />
            <path
                d="M560 200 C 480 140, 380 120, 280 160 C 200 190, 140 250, 100 320
                   C 160 290, 240 270, 320 280 C 280 310, 240 340, 200 380
                   C 280 350, 360 330, 440 340 C 420 370, 400 400, 390 430
                   C 460 380, 520 320, 560 260 Z"
                fill="url(#dragonGrad)"
            />
            <path
                d="M510 280 C 450 320, 380 360, 300 400 C 220 440, 140 480, 80 540
                   C 120 530, 180 510, 240 490 C 300 470, 360 440, 420 400
                   C 460 370, 490 330, 510 300 Z"
                fill="url(#dragonGrad)"
            />
        </svg>

        {/* Малый дракон слева снизу (отражён) */}
        <svg
            viewBox="0 0 800 600"
            className="absolute -left-10 bottom-0 h-100 w-150 scale-x-[-1] opacity-15"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path
                d="M620 80 C 640 60, 680 60, 700 90 C 720 120, 710 150, 690 170
                   C 700 180, 720 185, 730 210 C 735 225, 720 230, 705 225
                   C 690 240, 670 250, 660 275 C 650 300, 660 330, 640 350
                   C 620 370, 590 360, 580 340 C 570 320, 580 300, 560 290
                   C 540 280, 520 295, 510 280 C 500 265, 520 250, 540 245
                   C 520 230, 500 210, 510 190 C 520 170, 550 170, 560 150
                   C 570 130, 590 100, 620 80 Z"
                fill="url(#dragonGrad)"
            />
            <path
                d="M560 200 C 480 140, 380 120, 280 160 C 200 190, 140 250, 100 320
                   C 160 290, 240 270, 320 280 C 280 310, 240 340, 200 380
                   C 280 350, 360 330, 440 340 C 420 370, 400 400, 390 430
                   C 460 380, 520 320, 560 260 Z"
                fill="url(#dragonGrad)"
            />
        </svg>
    </div>
);
