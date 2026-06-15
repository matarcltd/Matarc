import { ArrowUpRight, Mail } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef } from "react";

type Product = {
  name: string;
  label: string;
  copy: string;
  href?: string;
};

const products: Product[] = [
  {
    name: "Billeon Flow",
    label: "Expense management",
    copy: "An expense management platform for businesses, using AI receipt scanning to capture spend and allocate expenses to the right teams, projects, and budgets.",
    href: "https://www.billeon.co.uk",
  },
  {
    name: "Billeon Bridge",
    label: "Accounting client bridge",
    copy: "A platform that creates a seamless bridge between accounting firms and their clients for expense capture, document flow, and accounting workflows.",
    href: "https://www.billeon.co.uk",
  },
  {
    name: "Orbicall",
    label: "Voice automation",
    copy: "Call intelligence for routing, follow-ups, summaries, and conversational operations at scale.",
  },
  {
    name: "Sportark",
    label: "Sports-only social platform",
    copy: "A dedicated social network for fans to post match reactions, follow supporters, browse sports conversation, and join moderated communities around live moments.",
    href: "https://www.sportark.com",
  },
];

const navItems = [
  { label: "Products", href: "#products" },
  { label: "About Us", href: "#about" },
  { label: "Contact Us", href: "#contact" },
];

const parentCompanyEmail = "hello@matarc.com";
const companyEnquiries = ["Partnerships", "Press", "Investors", "Hiring", "General MatArc"];

function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    const COUNT = 240;
    const CONNECT_DIST = 160;
    const MOUSE = { x: -9999, y: -9999 };

    function resize() {
      if (!canvas) return;
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    }
    resize();
    window.addEventListener("resize", resize);
    canvas.addEventListener("mousemove", (e) => {
      const r = canvas.getBoundingClientRect();
      MOUSE.x = e.clientX - r.left;
      MOUSE.y = e.clientY - r.top;
    });
    canvas.addEventListener("mouseleave", () => {
      MOUSE.x = -9999;
      MOUSE.y = -9999;
    });

    type Particle = {
      x: number; y: number;
      vx: number; vy: number;
      r: number; alpha: number;
      phase: number; speed: number;
    };

    const particles: Particle[] = Array.from({ length: COUNT }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.22,
      vy: (Math.random() - 0.5) * 0.22,
      r: Math.random() * 1.6 + 0.6,
      alpha: Math.random() * 0.58 + 0.14,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.006 + 0.003,
    }));

    function draw(t: number) {
      if (!canvas || !ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        const pulse = 0.72 + 0.28 * Math.sin(t * p.speed + p.phase);
        const a = p.alpha * pulse;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${a})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < CONNECT_DIST) {
            const lineA = (1 - dist / CONNECT_DIST) * 0.16 * pulse;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(255,255,255,${lineA})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }

        const mdx = p.x - MOUSE.x;
        const mdy = p.y - MOUSE.y;
        const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
        if (mdist < CONNECT_DIST * 1.4) {
          const lineA = (1 - mdist / (CONNECT_DIST * 1.4)) * 0.34;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(MOUSE.x, MOUSE.y);
          ctx.strokeStyle = `rgba(255,255,255,${lineA})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      animId = requestAnimationFrame(draw);
    }

    animId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <canvas
        ref={canvasRef}
        className="pointer-events-auto absolute inset-0 h-full w-full opacity-100"
        style={{ display: "block" }}
      />
      {/* soft top-left bloom */}
      <div className="absolute -left-32 -top-32 h-[36rem] w-[36rem] rounded-full bg-white/[0.04] blur-[100px]" />
      {/* soft bottom-right */}
      <div className="absolute -bottom-24 right-[-8rem] h-[28rem] w-[28rem] rounded-full bg-white/[0.025] blur-[90px]" />
      {/* center radial fade so text stays legible */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,transparent_0%,rgba(0,0,0,0.45)_70%,rgba(0,0,0,0.82)_100%)]" />
      {/* bottom fade into products section */}
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-b from-transparent to-black/70" />
    </div>
  );
}

function NavBar() {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/[0.06] bg-background/70 backdrop-blur-2xl">
      <nav className="mx-auto flex h-24 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#" aria-label="MatArc home" className="flex h-24 w-80 items-center rounded-sm sm:h-28 sm:w-[28rem]">
          <img
            src="/matarc-logo.png"
            alt="MatArc"
            className="h-full w-full object-contain object-left"
          />
        </a>
        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a key={item.label} href={item.href} className="text-[13px] text-white/46 transition-colors hover:text-white/90">
              {item.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}

function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden px-5 pt-28 sm:px-8">
      <ParticleField />
      <div className="relative z-10 mx-auto w-full max-w-7xl pb-20 pt-24">
        <div>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="mb-8 text-[12px] font-medium uppercase tracking-[0.32em] text-white/38">
            Applied AI product studio
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }} className="max-w-5xl text-[clamp(4.5rem,15vw,13rem)] font-semibold leading-[0.82] tracking-[-0.085em] text-white">
            MatArc
          </motion.h1>
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.22 }} className="mt-10 max-w-2xl border-l border-white/16 pl-6">
            <p className="text-xl font-normal leading-8 tracking-[-0.02em] text-white/72 sm:text-2xl sm:leading-9">
              MatArc builds focused platforms for finance teams, accounting firms, voice operations, and sports communities - practical tools with AI where it does real work.
            </p>
          </motion.div>
          <motion.a
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.34 }}
            href="#products"
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-black transition hover:bg-white/82"
          >
            Explore products <ArrowUpRight className="h-4 w-4" />
          </motion.a>
        </div>
      </div>
    </section>
  );
}

function ProductsSection() {
  const productCardClassName =
    "group block min-h-72 border-b border-white/[0.08] p-7 text-left no-underline transition-colors hover:bg-white/[0.035] md:border-r md:[&:nth-child(2n)]:border-r-0 lg:[&:nth-child(2n)]:border-r lg:[&:nth-child(3n)]:border-r-0";

  return (
    <section id="products" className="border-t border-white/[0.06] px-5 py-28 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <p className="text-[12px] font-medium uppercase tracking-[0.32em] text-white/35">Platforms</p>
          <h2 className="max-w-4xl text-4xl font-medium leading-[1.02] tracking-[-0.055em] text-white sm:text-6xl">
            Four focused products, each built around a real workflow.
          </h2>
        </div>
        <div className="grid border-t border-white/[0.08] md:grid-cols-2 lg:grid-cols-3">
          {products.map((product, index) => {
            const cardContent = (
              <>
                <div className="mb-16 flex items-center justify-between">
                  <span className="text-[12px] text-white/28">0{index + 1}</span>
                  <ArrowUpRight className="h-4 w-4 text-white/22 transition group-hover:text-white/70" />
                </div>
                <h3 className="text-2xl font-medium tracking-[-0.04em] text-white">{product.name}</h3>
                <p className="mt-2 text-sm text-white/38">{product.label}</p>
                <p className="mt-6 max-w-sm text-[15px] leading-7 text-white/55">{product.copy}</p>
              </>
            );

            if (product.href) {
              return (
                <motion.a
                  key={product.name}
                  href={product.href}
                  target="_blank"
                  rel="noreferrer"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.55, delay: index * 0.04 }}
                  className={productCardClassName}
                >
                  {cardContent}
                </motion.a>
              );
            }

            return (
              <motion.article
                key={product.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.55, delay: index * 0.04 }}
                className={productCardClassName}
              >
                {cardContent}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FooterSection() {
  return (
    <footer id="about" className="px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-7xl border-t border-white/[0.08] pt-10">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div>
            <p className="text-[13px] font-medium tracking-[0.28em] text-white">MatArc</p>
            <p className="mt-4 max-w-md text-sm leading-6 text-white/38">AI software with restraint, precision, and operational depth.</p>
          </div>

          <section id="contact" className="scroll-mt-28">
            <p className="text-[12px] font-medium uppercase tracking-[0.32em] text-white/35">Contact Us</p>
            <h2 className="mt-4 max-w-2xl text-3xl font-medium leading-tight tracking-[-0.04em] text-white sm:text-5xl">
              Parent-company enquiries
            </h2>
            <p className="mt-5 max-w-2xl text-[15px] leading-7 text-white/52">
              For partnerships, press, investors, hiring, and general MatArc conversations. Product-specific support and sales stay with each product team.
            </p>

            <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <a
                href={`mailto:${parentCompanyEmail}?subject=MatArc%20company%20enquiry`}
                className="group inline-flex w-fit items-center gap-3 border border-white/12 px-4 py-3 text-sm text-white/78 transition hover:border-white/26 hover:bg-white/[0.04] hover:text-white"
              >
                <Mail className="h-4 w-4 text-white/48 transition group-hover:text-white/80" />
                {parentCompanyEmail}
                <ArrowUpRight className="h-3.5 w-3.5 text-white/40 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white/80" />
              </a>
            </div>

            <div className="mt-7 flex flex-wrap gap-2">
              {companyEnquiries.map((item) => (
                <span key={item} className="border border-white/[0.08] px-3 py-2 text-xs text-white/40">
                  {item}
                </span>
              ))}
            </div>
          </section>
        </div>

        <div className="mt-12 flex flex-wrap gap-6 border-t border-white/[0.08] pt-6 text-sm text-white/35">
          <a className="hover:text-white/80" href="#">Privacy</a>
          <a className="hover:text-white/80" href="#">Terms</a>
          <a className="hover:text-white/80" href="#">Careers</a>
          <span>© 2026</span>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <main className="min-h-screen bg-background font-sans text-foreground antialiased selection:bg-white selection:text-black">
      <NavBar />
      <HeroSection />
      <ProductsSection />
      <FooterSection />
    </main>
  );
}
