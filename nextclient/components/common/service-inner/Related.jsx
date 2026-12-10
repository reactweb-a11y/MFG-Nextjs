import Link from "next/link";

export default function Related({ site = "creative", items = [] }) {
  const it = site === "it-solutions";
  return (
    <nav aria-label="Related services" style={{ maxWidth: 1320, width: "100%", margin: "0 auto", padding: "20px clamp(18px,4vw,32px) 60px" }}>
      <div style={{ font: "500 12.5px 'IBM Plex Mono'", color: "#0D5BD7", letterSpacing: ".08em", marginBottom: 18 }}>RELATED SERVICES</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,280px),1fr))", gap: 16 }}>
        {items.map(({ category, title, href }) => (
          <Link key={href} href={href} style={{ background: "#fff", border: "1px solid #E1E7F3", borderRadius: 14, padding: 22, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, color: "#0B1220" }}>
            <span style={{ display: "grid", gap: 6 }}>
              <span style={{ font: "500 11.5px 'IBM Plex Mono'", color: "#5B6675" }}>{category}</span>
              <span style={{ font: "700 19px 'Outfit'" }}>{title}</span>
            </span>
            <span aria-hidden="true" style={{ width: 34, height: 34, flexShrink: 0, borderRadius: "50%", display: "grid", placeItems: "center", fontWeight: 700, background: it ? "#EEF3FF" : "#0A1626", color: it ? "#0D5BD7" : "#FFC400" }}>→</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
