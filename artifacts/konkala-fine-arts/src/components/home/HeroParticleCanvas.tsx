import { useEffect, useRef } from 'react';

export function HeroParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    class Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      color: string;
      type: 'circle' | 'note';
      char?: string;
      opacity: number;
      fadeSpeed: number;

      constructor() {
        this.x = Math.random() * canvas!.width;
        this.y = Math.random() * canvas!.height;
        this.size = Math.random() * 5 + 1;
        this.speedX = Math.random() * 1 - 0.5;
        this.speedY = Math.random() * -1 - 0.5; // Always float up slightly
        
        // Warm palette colors
        const colors = ['#C56A3B', '#D4A373', '#EBE5DB', '#1B2A41'];
        this.color = colors[Math.floor(Math.random() * colors.length)];
        
        this.type = Math.random() > 0.8 ? 'note' : 'circle';
        
        const notes = ['♪', '♫', '♬', '♭', '♮'];
        this.char = notes[Math.floor(Math.random() * notes.length)];
        
        this.opacity = Math.random() * 0.5;
        this.fadeSpeed = Math.random() * 0.01 - 0.005;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.opacity += this.fadeSpeed;

        if (this.opacity <= 0 || this.opacity >= 0.6) {
          this.fadeSpeed *= -1;
        }

        if (this.y < 0) {
          this.y = canvas!.height;
          this.x = Math.random() * canvas!.width;
        }
      }

      draw() {
        if (!ctx) return;
        ctx.globalAlpha = Math.max(0, this.opacity);
        
        if (this.type === 'circle') {
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
          ctx.fillStyle = this.color;
          ctx.fill();
        } else if (this.char) {
          ctx.font = `${this.size * 3}px serif`;
          ctx.fillStyle = this.color;
          ctx.fillText(this.char, this.x, this.y);
        }
        
        ctx.globalAlpha = 1;
      }
    }

    const initParticles = () => {
      particles = [];
      const numParticles = Math.min(window.innerWidth / 10, 100);
      for (let i = 0; i < numParticles; i++) {
        particles.push(new Particle());
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
      }
      
      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener('resize', resize);
    resize();
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-0"
      style={{ mixBlendMode: 'multiply' }}
    />
  );
}
