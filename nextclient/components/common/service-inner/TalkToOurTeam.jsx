import Link from "next/link";

export default function TalkToOurTeam({ site = "creative", heading, label = "Talk to our team →", href, capabilityHref }) {
  const it = site === "it-solutions";
  return (
    <section id="service-contact" style={{ padding: "0 clamp(18px,4vw,32px) clamp(56px,8vw,100px)" }}>
      <div style={{ maxWidth: 1320, margin: "0 auto", background: it ? "#0D5BD7" : "#FF5A4D", color: "#fff", borderRadius: 18, padding: "clamp(32px,6vw,64px)", display: "flex", flexWrap: "wrap", gap: 28, alignItems: "center", justifyContent: "space-between", position: "relative", overflow: "hidden" }}>
        {it && <img src="/assets/mf-icon.png" alt="" style={{ position: "absolute", right: -40, bottom: -60, width: 260, opacity: .14, pointerEvents: "none" }} />}
        <div style={{ position: "relative", maxWidth: 640 }}>
          <h2 style={{ font: "800 clamp(30px,3.6vw,50px)/1.05 'Outfit'", letterSpacing: "-.035em", margin: 0, textWrap: "balance" }}>{heading}</h2>
          {it && <p style={{ margin: "14px 0 0", fontSize: 17, color: "rgba(255,255,255,.85)" }}>A solutions architect replies within one business day.</p>}
        </div>
        <div style={{ position: "relative", display: "flex", flexWrap: "wrap", gap: 12 }}>
          <Link href={href || `/${site}/contact`} style={{ padding: "17px 24px", background: "#fff", color: "#0B1220", borderRadius: 10, fontWeight: 600, fontSize: 16 }}>{label}</Link>
          {capabilityHref && <Link href={capabilityHref} style={{ padding: "17px 22px", color: "#fff", border: "1.5px solid rgba(255,255,255,.4)", borderRadius: 10 }}>Capability statement (PDF)</Link>}
        </div>
      </div>
    </section>
  );
}
