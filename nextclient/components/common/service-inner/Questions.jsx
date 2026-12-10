"use client";

import { useState } from "react";

export default function Questions({ site = "creative", heading, number = "03", items = [] }) {
  const [open, setOpen] = useState(site === "it-solutions" ? 0 : -1);
  return (
    <section style={{ maxWidth: 1320, width: "100%", margin: "0 auto", padding: "clamp(48px,7vw,88px) clamp(18px,4vw,32px)", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,380px),1fr))", gap: "40px 64px" }}>
      <div>
        <div style={{ font: "500 12.5px 'IBM Plex Mono'", color: "#0D5BD7", letterSpacing: ".08em" }}>{number} — QUESTIONS</div>
        <h2 style={{ font: "800 clamp(28px,3.4vw,48px)/1.06 'Outfit'", letterSpacing: "-.035em", margin: "14px 0 0" }}>{heading}</h2>
      </div>
      <div style={{ borderTop: "1.5px solid #0B1220" }}>
        {items.map((item, index) => {
          const [question, answer] = Array.isArray(item) ? item : [item.question, item.answer];
          const active = open === index;
          return (
            <div key={question} style={{ borderBottom: "1px solid #D5DDEC" }}>
              <button type="button" aria-expanded={active} aria-controls={`service-answer-${index}`} onClick={() => setOpen(active ? -1 : index)} style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, padding: "20px 0", border: 0, background: "transparent", textAlign: "left", font: "600 18px/1.35 'Outfit'", color: "#0B1220", cursor: "pointer" }}>
                {question}
                <span aria-hidden="true" style={{ width: 30, height: 30, flexShrink: 0, borderRadius: "50%", display: "grid", placeItems: "center", background: active ? "#0D5BD7" : "#EEF3FF", color: active ? "#fff" : "#0D5BD7" }}>{active ? "−" : "+"}</span>
              </button>
              <div id={`service-answer-${index}`} hidden={!active} style={{ padding: "0 30px 22px 0", fontSize: 16, lineHeight: 1.6, color: "#4A5565" }}>{answer}</div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
