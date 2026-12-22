
import { useEffect, useRef } from "react";

import "@styles/background_noel.css";

type Emoji = {
    x: number;
    y: number;
    vy: number;
    size: number;
    emoji: string;
    opacity: number;
    drift: number;
};

export default function BackgroundNoel() {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const emojisRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const emojiContainer = emojisRef.current;

        if (!canvas || !emojiContainer) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let particles: P[] = [];
        let emojis: Emoji[] = [];
        let raf: number;

        const EMOJIS = [
            "❄️",
            "❅",
            "❆",
            "🎄",
            "🎁",
            "⭐",
            "✨",
            "🔔",
        ];

        // ===================== RESIZE =====================
        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        // ===================== SNOW PARTICLES =====================
        class P {
            x = 0;
            y = 0;
            vx = 0;
            vy = 0;
            size = 0;
            alpha = 0;
            color = "255,255,255";

            constructor() {
                this.reset();
            }

            reset() {
                this.x = Math.random() * window.innerWidth;
                this.y = Math.random() * window.innerHeight;

                this.vx = (Math.random() - 0.5) * 0.5;
                this.vy = Math.random() * 0.7 + 0.2;

                this.size = Math.random() * 2.5 + 0.5;
                this.alpha = Math.random() * 0.6 + 0.2;

                // Blanc neige ou doré
                this.color =
                    Math.random() > 0.75
                        ? "255,215,140"
                        : "255,255,255";
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;

                this.x += Math.sin(Date.now() * 0.001 + this.y) * 0.2;

                if (
                    this.y > window.innerHeight + 10 ||
                    this.x < -10 ||
                    this.x > window.innerWidth + 10
                ) {
                    this.reset();
                    this.y = -10;
                }
            }

            draw(ctx: CanvasRenderingContext2D) {
                ctx.save();

                ctx.globalAlpha = this.alpha;
                ctx.fillStyle = `rgb(${this.color})`;

                ctx.shadowBlur = 8;
                ctx.shadowColor = `rgba(${this.color}, 0.6)`;

                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();

                ctx.restore();
            }
        }

        // ===================== FLOATING EMOJIS =====================
        const createEmoji = (): Emoji => ({
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,

            vy: Math.random() * 0.5 + 0.15,
            size: Math.random() * 16 + 14,

            emoji:
                EMOJIS[Math.floor(Math.random() * EMOJIS.length)],

            opacity: Math.random() * 0.45 + 0.2,
            drift: Math.random() * Math.PI * 2,
        });

        const getEmojiCount = () => {
            if (window.innerWidth < 600) return 7;
            if (window.innerWidth < 1024) return 11;
            return 15;
        };

        // ===================== INIT =====================
        const init = () => {
            particles = Array.from(
                { length: 150 },
                () => new P()
            );

            emojis = Array.from(
                { length: getEmojiCount() },
                () => createEmoji()
            );
        };

        // ===================== UPDATE EMOJIS =====================
        const updateEmojis = () => {
            emojis.forEach((e) => {
                e.x += Math.sin(Date.now() * 0.001 + e.drift) * 0.4;
                e.y += e.vy;

                if (e.y > window.innerHeight + 50) {
                    e.x = Math.random() * window.innerWidth;
                    e.y = -50;

                    e.emoji =
                        EMOJIS[
                            Math.floor(Math.random() * EMOJIS.length)
                        ];
                }
            });
        };

        // ===================== DRAW EMOJIS =====================
        const drawEmojis = () => {
            emojis.forEach((e, i) => {
                let span = emojiContainer.children[
                    i
                ] as HTMLSpanElement;

                if (!span) {
                    span = document.createElement("span");

                    span.style.position = "absolute";
                    span.style.transform = "translate(-50%, -50%)";
                    span.style.pointerEvents = "none";
                    span.style.userSelect = "none";

                    span.style.filter =
                        "drop-shadow(0 0 8px rgba(255,215,140,0.35))";

                    emojiContainer.appendChild(span);
                }

                span.textContent = e.emoji;
                span.style.left = `${e.x}px`;
                span.style.top = `${e.y}px`;
                span.style.fontSize = `${e.size}px`;
                span.style.opacity = `${e.opacity}`;
            });
        };

        // ===================== ANIMATION =====================
        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            particles.forEach((p) => {
                p.update();
                p.draw(ctx);
            });

            updateEmojis();
            drawEmojis();

            raf = requestAnimationFrame(animate);
        };

        resize();
        init();
        animate();

        // ===================== WINDOW RESIZE =====================
        const handleResize = () => {
            resize();

            emojis = Array.from(
                { length: getEmojiCount() },
                () => createEmoji()
            );

            emojiContainer.innerHTML = "";
            particles = Array.from(
                { length: 150 },
                () => new P()
            );
        };

        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("resize", handleResize);
            cancelAnimationFrame(raf);
            emojiContainer.innerHTML = "";
        };
    }, []);

    return (
        <>
            <div className="bg_noel-gradient" />
            <canvas ref={canvasRef} className="particles_noel" />
            <div ref={emojisRef} className="emoji_noel-layer" />
        </>
    );
}
