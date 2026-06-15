import { useRef } from "react";
import { motion, useInView } from "motion/react";

const products = [
  {
    id: "01",
    name: "Arca",
    category: "Language Intelligence",
    description:
      "Advanced natural language processing engine built for enterprise-scale document understanding, semantic search, and contextual reasoning.",
    status: "Available",
    tags: ["NLP", "Search", "Enterprise"],
  },
  {
    id: "02",
    name: "Matris",
    category: "Data Intelligence",
    description:
      "Autonomous data analysis platform that transforms raw datasets into structured insights. Predictive modeling without code.",
    status: "Available",
    tags: ["Analytics", "ML", "Automation"],
  },
  {
    id: "03",
    name: "Vela",
    category: "Vision Systems",
    description:
      "Computer vision infrastructure for real-time image and video analysis. Built for accuracy at scale across industrial and commercial environments.",
    status: "Available",
    tags: ["Vision", "Real-time", "API"],
  },
  {
    id: "04",
    name: "Koru",
    category: "Agent Framework",
    description:
      "Orchestration layer for deploying autonomous AI agents. Chain reasoning, memory, and action execution in production-grade pipelines.",
    status: "Beta",
    tags: ["Agents", "Orchestration", "LLM"],
  },
  {
    id: "05",
    name: "Solis",
    category: "Predictive Operations",
    description:
      "Operational intelligence suite that forecasts system failures, resource demand, and workflow bottlenecks before they occur.",
    status: "Coming Soon",
    tags: ["Ops", "Forecasting", "Infrastructure"],
  },
  {
    id: "06",
    name: "Nexen",
    category: "Secure AI",
    description:
      "Privacy-first AI runtime for sensitive environments. On-premise deployment with full data sovereignty and audit-grade compliance.",
    status: "Coming Soon",
    tags: ["Security", "Privacy", "On-Premise"],
  },
];

const statusColors: Record<string, string> = {
  Available: "#4ade80",
  Beta: "#facc15",
  "Coming Soon": "#555555",
};

function ProductCard({ product, index }: { product: (typeof products)[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex flex-col"
      style={{
        backgroundColor: "#0e0e0e",
        border: "1px solid rgba(255,255,255,0.06)",
        borderRadius: "6px",
        padding: "36px",
        cursor: "default",
        transition: "border-color 0.3s ease, background-color 0.3s ease",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.14)";
        (e.currentTarget as HTMLDivElement).style.backgroundColor = "#111111";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.06)";
        (e.currentTarget as HTMLDivElement).style.backgroundColor = "#0e0e0e";
      }}
    >
      <div className="flex items-start justify-between mb-6">
        <span
          style={{
            fontFamily: "'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif",
            fontSize: "11px",
            color: "#333333",
            letterSpacing: "0.12em",
            fontWeight: 500,
          }}
        >
          {product.id}
        </span>
        <span
          style={{
            fontFamily: "'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif",
            fontSize: "10px",
            color: statusColors[product.status],
            letterSpacing: "0.1em",
            fontWeight: 500,
          }}
        >
          {product.status}
        </span>
      </div>

      <div className="mb-2">
        <span
          style={{
            fontFamily: "'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif",
            fontSize: "10px",
            color: "#444444",
            letterSpacing: "0.15em",
            fontWeight: 500,
            textTransform: "uppercase",
          }}
        >
          {product.category}
        </span>
      </div>

      <h3
        style={{
          fontFamily: "'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif",
          fontSize: "28px",
          fontWeight: 500,
          color: "#e8e8e8",
          letterSpacing: "-0.01em",
          lineHeight: 1,
          marginBottom: "16px",
        }}
      >
        {product.name}
      </h3>

      <p
        style={{
          fontFamily: "'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif",
          fontSize: "14px",
          fontWeight: 300,
          color: "#555555",
          lineHeight: 1.7,
          flexGrow: 1,
          marginBottom: "28px",
        }}
      >
        {product.description}
      </p>

      <div className="flex flex-wrap gap-2 mt-auto">
        {product.tags.map((tag) => (
          <span
            key={tag}
            style={{
              fontFamily: "'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif",
              fontSize: "10px",
              color: "#444444",
              border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: "3px",
              padding: "3px 10px",
              letterSpacing: "0.08em",
              fontWeight: 400,
            }}
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export function ProductsSection() {
  const headingRef = useRef<HTMLDivElement>(null);
  const headingInView = useInView(headingRef, { once: true, margin: "-80px" });

  return (
    <section
      id="products"
      style={{ backgroundColor: "#080808", paddingTop: "120px", paddingBottom: "120px" }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 40px" }}>
        <div ref={headingRef} className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: "'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif",
              fontSize: "11px",
              letterSpacing: "0.22em",
              color: "#444444",
              marginBottom: "24px",
              fontWeight: 500,
            }}
          >
            PRODUCTS
          </motion.div>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              animate={headingInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              style={{
                fontFamily: "'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif",
                fontSize: "clamp(36px, 5vw, 56px)",
                fontWeight: 500,
                color: "#e8e8e8",
                letterSpacing: "-0.025em",
                lineHeight: 1.05,
                maxWidth: 480,
              }}
            >
              Six products.<br />One vision.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={headingInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              style={{
                fontFamily: "'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif",
                fontSize: "14px",
                fontWeight: 300,
                color: "#444444",
                lineHeight: 1.7,
                maxWidth: 320,
              }}
            >
              Each product is independently deployable, and designed to work together as a unified AI infrastructure stack.
            </motion.p>
          </div>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={headingInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            style={{
              height: 1,
              backgroundColor: "rgba(255,255,255,0.06)",
              marginTop: "48px",
              transformOrigin: "left",
            }}
          />
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
            gap: "1px",
            backgroundColor: "rgba(255,255,255,0.04)",
            borderRadius: "6px",
            overflow: "hidden",
          }}
        >
          {products.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
