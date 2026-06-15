import { motion } from "motion/react";

export function NavBar() {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5"
      style={{ backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)", backgroundColor: "rgba(8,8,8,0.7)", borderBottom: "1px solid rgba(255,255,255,0.05)" }}
    >
      <span
        style={{
          fontFamily: "'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif",
          letterSpacing: "0.25em",
          fontSize: "15px",
          fontWeight: 500,
          color: "#f0f0f0",
        }}
      >
        MatArc
      </span>
      <div className="flex items-center gap-8">
        {["Products", "Company", "Contact"].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            style={{
              fontFamily: "'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif",
              fontSize: "13px",
              fontWeight: 400,
              color: "#888888",
              textDecoration: "none",
              letterSpacing: "0.05em",
              transition: "color 0.2s ease",
            }}
            onMouseEnter={(e) => ((e.target as HTMLAnchorElement).style.color = "#f0f0f0")}
            onMouseLeave={(e) => ((e.target as HTMLAnchorElement).style.color = "#888888")}
          >
            {item}
          </a>
        ))}
      </div>
    </motion.nav>
  );
}
