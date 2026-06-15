import { useEffect, useRef } from "react";
import { motion } from "motion/react";

function AnimatedGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let time = 0;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      const { width, height } = canvas;
      ctx.clearRect(0, 0, width, height);

      const cols = 24;
      const rows = 14;
      const cellW = width / cols;
      const cellH = height / rows;

      for (let r = 0; r <= rows; r++) {
        for (let c = 0; c <= cols; c++) {
          const x = c * cellW;
          const y = r * cellH;
          const dist = Math.sqrt(Math.pow(c - cols / 2, 2) + Math.pow(r - rows / 2, 2));
          const wave = Math.sin(dist * 0.4 - time * 0.8) * 0.5 + 0.5;
          const alpha = wave * 0.12 + 0.02;
          ctx.strokeStyle = `rgba(255,255,255,${alpha})`;
          ctx.lineWidth = 0.5;

          if (c < cols) {
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(x + cellW, y);
            ctx.stroke();
          }
          if (r < rows) {
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(x, y + cellH);
            ctx.stroke();
          }

          const dotAlpha = wave * 0.3 + 0.05;
          ctx.beginPath();
          ctx.arc(x, y, 1, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255,255,255,${dotAlpha})`;
          ctx.fill();
        }
      }

      time += 0.016;
      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ opacity: 0.6 }}
    />
  );
}

function FloatingOrb({ x, y, size, delay }: { x: string; y: string; size: number; delay: number }) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{
        left: x,
        top: y,
        width: size,
        height: size,
        background: "radial-gradient(circle, rgba(255,255,255,0.03) 0%, transparent 70%)",
        filter: "blur(40px)",
      }}
      animate={{
        scale: [1, 1.15, 1],
        opacity: [0.4, 0.7, 0.4],
      }}
      transition={{
        duration: 6 + delay,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
    />
  );
}

export function HeroSection() {
  return (
    <section
      className="relative flex flex-col items-center justify-center overflow-hidden"
      style={{ minHeight: "100vh", backgroundColor: "#080808" }}
    >
      <AnimatedGrid />
      <FloatingOrb x="10%" y="20%" size={400} delay={0} />
      <FloatingOrb x="65%" y="50%" size={500} delay={2} />
      <FloatingOrb x="30%" y="70%" size={300} delay={4} />

      <div className="relative z-10 flex flex-col items-center text-center px-6" style={{ maxWidth: 900 }}>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: "'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif",
            fontSize: "11px",
            letterSpacing: "0.22em",
            color: "#555555",
            marginBottom: "2.5rem",
            fontWeight: 500,
          }}
        >
          AI SOFTWARE COMPANY
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: "'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif",
            fontSize: "clamp(56px, 10vw, 112px)",
            fontWeight: 600,
            color: "#f0f0f0",
            letterSpacing: "-0.03em",
            lineHeight: 1,
            marginBottom: "2rem",
          }}
        >
          MatArc
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: "'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif",
            fontSize: "clamp(16px, 2vw, 20px)",
            fontWeight: 300,
            color: "#555555",
            lineHeight: 1.7,
            maxWidth: 560,
            marginBottom: "3.5rem",
          }}
        >
          Building the next generation of AI software. Precision tools for an intelligent world.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-4"
        >
          <a
            href="#products"
            style={{
              fontFamily: "'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif",
              fontSize: "13px",
              fontWeight: 500,
              letterSpacing: "0.08em",
              color: "#080808",
              backgroundColor: "#f0f0f0",
              padding: "12px 28px",
              borderRadius: "4px",
              textDecoration: "none",
              transition: "background-color 0.2s ease, color 0.2s ease",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "#cccccc";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "#f0f0f0";
            }}
          >
            Explore Products
          </a>
          <a
            href="#company"
            style={{
              fontFamily: "'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif",
              fontSize: "13px",
              fontWeight: 400,
              letterSpacing: "0.08em",
              color: "#555555",
              padding: "12px 20px",
              textDecoration: "none",
              transition: "color 0.2s ease",
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "#f0f0f0")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "#555555")}
          >
            Our Story →
          </a>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-10 left-1/2"
        style={{ transform: "translateX(-50%)" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          style={{
            width: 1,
            height: 48,
            backgroundColor: "rgba(255,255,255,0.15)",
            borderRadius: 1,
          }}
        />
      </motion.div>
    </section>
  );
}
