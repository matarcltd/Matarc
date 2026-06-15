import { motion, useInView } from "motion/react";
import { useRef } from "react";

export function FooterSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <footer
      style={{
        backgroundColor: "#080808",
        borderTop: "1px solid rgba(255,255,255,0.05)",
        padding: "64px 40px",
      }}
    >
      <div
        ref={ref}
        style={{ maxWidth: 1200, margin: "0 auto" }}
        className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span
            style={{
              fontFamily: "'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif",
              fontSize: "15px",
              letterSpacing: "0.25em",
              fontWeight: 500,
              color: "#f0f0f0",
            }}
          >
            MatArc
          </span>
          <p
            style={{
              fontFamily: "'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif",
              fontSize: "12px",
              color: "#333333",
              marginTop: "8px",
              fontWeight: 300,
            }}
          >
            © 2026 MatArc. All rights reserved.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="flex gap-8"
        >
          {["Privacy", "Terms", "Careers", "Contact"].map((item) => (
            <a
              key={item}
              href="#"
              style={{
                fontFamily: "'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif",
                fontSize: "12px",
                color: "#333333",
                textDecoration: "none",
                letterSpacing: "0.05em",
                transition: "color 0.2s ease",
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "#888888")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "#333333")}
            >
              {item}
            </a>
          ))}
        </motion.div>
      </div>
    </footer>
  );
}
