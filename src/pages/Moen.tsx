import React, { useEffect, useRef } from "react";
import moenImg from "@/assets/moen.png";

interface Sprite {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  cooldown: number; // frames to wait before allowing another duplication
}

const MAX_SPRITES = Infinity; // no cap, will duplicate without limit
const DUPLICATE_COOLDOWN_FRAMES = 20;

const Moen: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const spritesRef = useRef<Sprite[]>([]);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Resize canvas to fit parent
    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      canvas.width = Math.floor(rect.width);
      canvas.height = Math.floor(rect.height);
    };
    resize();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    // Load image
    const img = new Image();
    imgRef.current = img;
    img.src = moenImg;

    // Init first sprite after image loads
    img.onload = () => {
      spritesRef.current = [
        {
          x: canvas.width / 2 - 40,
          y: canvas.height / 2 - 40,
          vx: 2,
          vy: 1.6,
          size: 80,
          cooldown: 0,
        },
      ];
      start();
    };

    const start = () => {
      const loop = () => {
        const { width, height } = canvas;
        ctx.clearRect(0, 0, width, height);

        const sprites = spritesRef.current;
        for (let i = 0; i < sprites.length; i++) {
          const s = sprites[i];
          // Move
          s.x += s.vx;
          s.y += s.vy;

          let hitX = false;
          let hitY = false;

          // Bounce logic
          if (s.x <= 0) {
            s.x = 0;
            s.vx *= -1;
            hitX = true;
          } else if (s.x + s.size >= width) {
            s.x = width - s.size;
            s.vx *= -1;
            hitX = true;
          }

          if (s.y <= 0) {
            s.y = 0;
            s.vy *= -1;
            hitY = true;
          } else if (s.y + s.size >= height) {
            s.y = height - s.size;
            s.vy *= -1;
            hitY = true;
          }

          // Slight speed increase on any edge hit
          if (hitX || hitY) {
            const SPEED_UP = 1.03;
            s.vx *= SPEED_UP;
            s.vy *= SPEED_UP;
          }

          // Edge detection => duplicate
          if ((hitX || hitY) && s.cooldown === 0 && sprites.length < MAX_SPRITES) {
            // create a duplicate with a slightly different velocity
            const speed = Math.max(1.5, Math.hypot(s.vx, s.vy)) * 1.03;
            const angle = Math.random() * Math.PI * 2;
            const nvx = Math.cos(angle) * speed;
            const nvy = Math.sin(angle) * speed;
            sprites.push({
              x: s.x,
              y: s.y,
              vx: nvx,
              vy: nvy,
              size: s.size,
              cooldown: DUPLICATE_COOLDOWN_FRAMES,
            });
            s.cooldown = DUPLICATE_COOLDOWN_FRAMES;
          }

          // Cooldown tick
          if (s.cooldown > 0) s.cooldown -= 1;

          // Draw
          if (imgRef.current) {
            ctx.drawImage(imgRef.current, s.x, s.y, s.size, s.size);
          }
        }

        rafRef.current = requestAnimationFrame(loop);
      };

      rafRef.current = requestAnimationFrame(loop);
    };

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      ro.disconnect();
    };
  }, []);

  return (
    <div className="w-full h-full min-h-[calc(100vh-2rem)] p-4">
      <div className="relative w-full h-[70vh] md:h-[78vh] lg:h-[82vh] rounded-xl overflow-hidden border border-border bg-muted">
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
        <div className="absolute top-3 right-3 z-10 text-right bg-background/70 backdrop-blur px-3 py-2 rounded-md text-sm">
          <div className="font-semibold">معين التوب</div>
          <div className="text-muted-foreground">لما يوصل الحفه رح يتدبل</div>
        </div>
      </div>
      <p className="mt-3 text-sm text-muted-foreground text-right">
        ملاحظة معين رح يتدبل لحد معين عشان ما ينيك الدنيا و يتكاثر
      </p>
    </div>
  );
};

export default Moen;
