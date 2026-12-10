import Link from "next/link";

export default function TopBreadcrumbs({
  site = "creative", name, category, eyebrow, title, highlight, dark = false, large = false,
}) {
  const it = site === "it-solutions";
  const muted = dark ? "rgba(255,255,255,.65)" : "#5B6675";
  return (
    <>
      <nav aria-label="Breadcrumb" style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center", font: "500 12.5px 'IBM Plex Mono'", color: muted }}>
        <Link href={`/${site}`} style={{ color: muted }}>{it ? "IT Solutions" : "Creative Hub"}</Link>
        <span>/</span>
        <Link href={`/${site}/services`} style={{ color: muted }}>{it ? category || "Services" : "Services"}</Link>
        <span>/</span>
        <span aria-current="page" style={{ color: dark ? "#fff" : "#0B1220" }}>{name || title}</span>
      </nav>
      {eyebrow && <div style={{ marginTop: 28, font: "500 12.5px 'IBM Plex Mono'", letterSpacing: ".08em", color: dark ? "#00BFA6" : "#0D5BD7" }}>{eyebrow}</div>}
      <h1 style={{ font: large ? "800 clamp(44px,5.6vw,82px)/1 'Outfit'" : "800 clamp(42px,5.4vw,78px)/1.02 'Outfit'", letterSpacing: "-.04em", margin: it ? "22px 0 0" : "18px 0 0", textWrap: "balance" }}>
        {title}<span style={{ color: "#FF5A4D" }}>{highlight}</span>
      </h1>
    </>
  );
}
