"use client";
import Link from "next/link";
export default function Footer(props = {}) {
  return (
    <>
      <footer
        style={{
          background: "#0B1220",
          color: "rgba(255,255,255,.6)",
          marginTop: "auto",
        }}
      >
        <div
          style={{
            maxWidth: "1320px",
            margin: "0 auto",
            padding: "56px clamp(18px,4vw,32px) clamp(18px,4vw,32px)",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,200px),1fr))",
            gap: "32px",
            fontSize: "14.5px",
            lineHeight: "1.9",
          }}
        >
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                marginBottom: "12px",
              }}
            >
              <span
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "10px",
                  background: "#fff",
                  display: "grid",
                  placeItems: "center",
                }}
              >
                <img
                  src={"/assets/mf-icon.png"}
                  alt={""}
                  style={{ width: "34px", display: "block" }}
                  onError={(e) => {
                    e.currentTarget.style.visibility = "hidden";
                  }}
                />
              </span>
              <span
                style={{ display: "flex", flexDirection: "column", gap: "5px" }}
              >
                <span style={{ font: "800 18px/1 'Outfit'", color: "#fff" }}>
                  {"MIND FRAME"}
                </span>
                <span
                  style={{
                    font: "600 10px/1 'Outfit'",
                    letterSpacing: ".42em",
                    color: "#00BFA6",
                  }}
                >
                  {"IT SOLUTIONS"}
                </span>
              </span>
            </div>
            {"Secure technology for agencies and enterprises."}
          </div>
          <div>
            <div
              style={{ color: "#fff", fontWeight: "600", marginBottom: "6px" }}
            >
              {"Build"}
            </div>
            {"Web Development"}
            <br />
            {"Mobile Apps"}
            <br />
            {"CRM Development"}
            <br />
            {"SaaS Development"}
          </div>
          <div>
            <div
              style={{ color: "#fff", fontWeight: "600", marginBottom: "6px" }}
            >
              {"Run & Secure"}
            </div>
            {"Cloud Computing"}
            <br />
            {"Cyber Security"}
            <br />
            {"Database & Mining"}
            <br />
            {"Managed Services"}
          </div>
          <div>
            <div
              style={{ color: "#fff", fontWeight: "600", marginBottom: "6px" }}
            >
              {"Mind Frame Global"}
            </div>
            <Link href={"/creative"} style={{ color: "#FFC400" }}>
              {"Creative & Marketing Hub →"}
            </Link>
            <br />
            {"About"}
            <br />
            {"Careers"}
          </div>
        </div>
        <div
          style={{
            maxWidth: "1320px",
            margin: "0 auto",
            padding: "18px clamp(18px,4vw,32px) 30px",
            borderTop: "1px solid rgba(255,255,255,.08)",
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "10px",
            font: "400 12px 'IBM Plex Mono'",
          }}
        >
          <span>{"© 2026 Mind Frame Global LLC"}</span>
          <span>{"Accessibility · Privacy · Vulnerability Disclosure"}</span>
        </div>
      </footer>
    </>
  );
}
