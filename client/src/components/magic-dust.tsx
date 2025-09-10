import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Physics2DPlugin } from 'gsap/Physics2DPlugin';

// Register GSAP plugins
gsap.registerPlugin(Physics2DPlugin);

interface Sprite {
  animation: any;
  texture: HTMLCanvasElement;
  width: number;
  height: number;
  alpha: number;
  rotation: number;
  scale: number;
  originX: number;
  originY: number;
  x: number;
  y: number;
}

export default function MagicDust() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const spritesRef = useRef<Sprite[]>([]);
  const createMagicDustRef = useRef<(x: number, y: number, count: number) => void>();

  useEffect(() => {
    const canvas = canvasRef.current;
    const panel = panelRef.current;
    if (!canvas || !panel) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resolution = window.devicePixelRatio || 1;
    const toRad = Math.PI / 180;
    let cvWidth = panel.offsetWidth;
    let cvHeight = panel.offsetHeight;

    const resizeCanvas = () => {
      cvWidth = panel.offsetWidth;
      cvHeight = panel.offsetHeight;
      canvas.width = cvWidth * resolution;
      canvas.height = cvHeight * resolution;
      canvas.style.width = cvWidth + 'px';
      canvas.style.height = cvHeight + 'px';
      ctx.scale(resolution, resolution);
    };

    const randomNr = (min: number, max?: number) => {
      if (max === undefined) { max = min; min = 0; }
      if (min > max) { const tmp = min; min = max; max = tmp; }
      return min + (max - min) * Math.random();
    };

    const randomInt = (min: number, max?: number) => {
      if (max === undefined) { max = min; min = 0; }
      if (min > max) { const tmp = min; min = max; max = tmp; }
      return Math.floor(min + (max - min + 1) * Math.random());
    };

    const createShape = (textureSpr: string, i: number, widthSpr: number, heightSpr: number) => {
      const canvas = document.createElement('canvas');
      const context = canvas.getContext('2d');
      if (!context) return canvas;

      canvas.width = widthSpr * resolution;
      canvas.height = heightSpr * resolution;
      const radius = widthSpr / 2;
      
      const gradient = context.createRadialGradient(radius, radius, 0, radius, radius, radius);
      
      if (i % 3 === 0) {
        gradient.addColorStop(0, 'rgba(177,255,252,0.75)');
        gradient.addColorStop(0.15, 'rgba(177,255,252,0.1)');
      } else if (i % 5 === 0) {
        gradient.addColorStop(0, 'rgba(202,76,255,0.6)');
        gradient.addColorStop(0.1, 'rgba(202,76,255,0.1)');
      } else {
        gradient.addColorStop(0, 'rgba(102,219,214,0.6)');
        gradient.addColorStop(0.1, 'rgba(102,219,214,0.1)');
      }
      gradient.addColorStop(0.65, 'rgba(0,0,0,0)');
      
      context.fillStyle = gradient;
      context.fillRect(0, 0, widthSpr, heightSpr);
      
      return canvas;
    };

    const renderCv = () => {
      ctx.clearRect(0, 0, cvWidth, cvHeight);
      for (let i = 0; i < spritesRef.current.length; i++) {
        const sprite = spritesRef.current[i];
        // Skip rendering sprite if it has no alpha
        if (!sprite.alpha) {
          continue;
        }
        ctx.save();
        const offsetX = sprite.originX * sprite.width;
        const offsetY = sprite.originY * sprite.height;
        ctx.translate(sprite.x + offsetX, sprite.y + offsetY);
        ctx.rotate(sprite.rotation * toRad);
        ctx.scale(sprite.scale, sprite.scale);
        ctx.globalAlpha = sprite.alpha;
        ctx.drawImage(sprite.texture, -offsetX, -offsetY);
        ctx.restore();
      }
    };

    const initFx = (
      textureSpr: string,
      totalSpr: number,
      minWidth: number, maxWidth: number,
      minHeight: number, maxHeight: number,
      xMin: number, xMax: number,
      yMin: number, yMax: number,
      veloMin: number, veloMax: number,
      angleMin: number, angleMax: number,
      startScaleMin: number, startScaleMax: number,
      endScaleMin: number, endScaleMax: number,
      rotStart: number, rotEndMin: number, rotEndMax: number,
      minDur: number, maxDur: number,
      fadeInDur: number, fadeOutDur: number,
      gravitySpr: number,
      delaySpr: number,
      repeatSpr: number,
      delayTl: number
    ) => {
      // Generate sprites
      for (let i = 0; i < totalSpr; i++) {
        const widthSpr = randomInt(minWidth, maxWidth);
        const heightSpr = randomInt(minHeight, maxHeight);
        const texture = createShape(textureSpr, i, widthSpr, heightSpr);
        spritesRef.current.push(createSprite(texture, widthSpr, heightSpr, 
          xMin, xMax, yMin, yMax, veloMin, veloMax, angleMin, angleMax,
          startScaleMin, startScaleMax, endScaleMin, endScaleMax,
          rotStart, rotEndMin, rotEndMax, minDur, maxDur,
          fadeInDur, fadeOutDur, gravitySpr, delaySpr, repeatSpr, delayTl));
      }

      createMagicDustRef.current = (x: number, y: number, n: number) => {
        for (let i = 0; i < n; i++) {
          const widthSpr = randomInt(minWidth, maxWidth);
          const heightSpr = randomInt(minHeight, maxHeight);
          const texture = createShape(textureSpr, Math.floor(Math.random() * 10), widthSpr, heightSpr);
          spritesRef.current.push(createSprite(texture, widthSpr, heightSpr,
            x, x, y, y, veloMin, veloMax, angleMin, angleMax,
            startScaleMin, startScaleMax, endScaleMin, endScaleMax,
            rotStart, rotEndMin, rotEndMax, minDur, maxDur,
            fadeInDur, fadeOutDur, gravitySpr, delaySpr, repeatSpr, delayTl, 2, x, y));
        }
      };

      // Start rendering animation
      gsap.ticker.add(renderCv);
    };

    const createSprite = (
      texture: HTMLCanvasElement,
      widthSpr: number, heightSpr: number,
      xMin: number, xMax: number, yMin: number, yMax: number,
      veloMin: number, veloMax: number, angleMin: number, angleMax: number,
      startScaleMin: number, startScaleMax: number, endScaleMin: number, endScaleMax: number,
      rotStart: number, rotEndMin: number, rotEndMax: number,
      minDur: number, maxDur: number, fadeInDur: number, fadeOutDur: number,
      gravitySpr: number, delaySpr: number, repeatSpr: number, delayTl: number,
      t?: number, x?: number, y?: number
    ): Sprite => {
      const width = texture.width / resolution;
      const height = texture.height / resolution;
      const duration = t || randomNr(minDur, maxDur);
      
      // Limit angle if needed
      let angleNr: number;
      if (angleMin === -90 && angleMax === -270) {
        angleNr = Math.random() < 0.5 ? 90 : 270; // only up or down
      } else if (angleMin === 0 && angleMax === -180) {
        angleNr = Math.random() < 0.5 ? 0 : 180; // only left or right
      } else {
        angleNr = randomNr(angleMin, angleMax);
      }
      
      // Create a new timeline for the sprite
      const fx_tl = gsap.timeline({
        delay: t ? 0 : randomNr(delaySpr),
        repeat: t ? 0 : repeatSpr,
        repeatDelay: randomNr(1)
      });
      
      // Sprite object default properties
      const sprite: Sprite = {
        animation: fx_tl,
        texture: texture,
        width: width,
        height: height,
        alpha: 0,
        rotation: randomNr(rotStart),
        scale: randomNr(startScaleMin, startScaleMax),
        originX: t ? 0.2 : 0.5,
        originY: t ? 0.3 : 0.5,
        x: x || randomNr(xMin, xMax),
        y: y || randomNr(yMin, yMax),
      };

      // Animate to
      fx_tl.add("start", delayTl)
        .to(sprite, t ? 0.3 : fadeInDur, { alpha: 1, ease: "power0.inOut" }, "start")
        .to(sprite, duration, {
          rotation: 180 * randomNr(rotEndMin, rotEndMax),
          scale: randomNr(endScaleMin, endScaleMax),
          physics2D: {
            velocity: randomNr(veloMin, veloMax),
            angle: angleNr,
            gravity: gravitySpr,
          }
        }, "start")
        // Fade out
        .to(sprite, t ? 1.5 : fadeOutDur, {
          alpha: 0,
          delay: t ? 1.5 : duration - fadeOutDur
        }, 0);

      return sprite;
    };

    const startFx = () => {
      // Advanced particle system
      initFx(
        "circle",          // texture
        800,               // total sprites (reduced for better performance)
        30, 60, 30, 60,    // width-+, height-+
        0, cvWidth, 0, cvHeight, // start position x-+, y-+
        4, 12, 0, 360,     // velocity-+, angle-+
        0.1, 2.5, 0.2, 0.8, // scale start-+, end-+
        360, 0, 0,         // rotation start, end-+
        1.7, 24,           // duration-+
        0.1, 2,            // fade in, out duration
        0.1,               // gravity
        8,                 // delay+ between sprites
        -1,                // repeat sprite animation (-1 = infinite)
        0                  // delay timeline
      );
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = panel.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const scrollPosition = window.pageYOffset;
      if (createMagicDustRef.current) {
        createMagicDustRef.current(x, y - scrollPosition, 5);
      }
    };

    const handleResize = () => {
      resizeCanvas();
    };

    resizeCanvas();
    startFx();

    panel.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);

    return () => {
      gsap.ticker.remove(renderCv);
      panel.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div 
      ref={panelRef} 
      className="fixed inset-0 pointer-events-none z-0"
      data-testid="magic-dust-container"
    >
      <canvas 
        ref={canvasRef} 
        className="w-full h-full"
        data-testid="magic-dust-canvas"
      />
    </div>
  );
}
