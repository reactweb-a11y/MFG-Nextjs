/* eslint-disable @next/next/no-img-element */
import Link from "next/link";

export const metadata = {
  title: "Nonprofit & Public Sector Marketing | Awareness & Engagement",
  description: "Communicate purpose, build community awareness and support participation through accessible branding, campaigns and digital experiences.",
};

// Standalone static page. All content and styles are defined in this file.
export default function NonprofitAndPublicSectorMarketingPage() {
  return (
    <>
      <style>{`
@import url("https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=IBM+Plex+Mono:wght@400;500&display=swap");

.mf-industries-nonprofit-and-public-sector-marketing {
  background: #F4F2ED;
  color: #0A1626;
  font-family: 'Outfit', system-ui, sans-serif;
  -webkit-font-smoothing: antialiased;
}
body:has(.mf-industries-nonprofit-and-public-sector-marketing) { margin: 0; }
.mf-industries-nonprofit-and-public-sector-marketing, .mf-industries-nonprofit-and-public-sector-marketing * { box-sizing: border-box; }
.mf-industries-nonprofit-and-public-sector-marketing a { color: #0D5BD7; text-decoration: none; cursor: pointer; }
.mf-industries-nonprofit-and-public-sector-marketing a:hover { color: #0A1626; }
.mf-industries-nonprofit-and-public-sector-marketing details summary { list-style: none; cursor: pointer; }
.mf-industries-nonprofit-and-public-sector-marketing details summary::-webkit-details-marker { display: none; }
.mf-industries-nonprofit-and-public-sector-marketing input::placeholder, .mf-industries-nonprofit-and-public-sector-marketing textarea::placeholder { color: #8A93A0; }
.mf-industries-nonprofit-and-public-sector-marketing .hover-yellow-button:hover { background: #F0B400 !important; color: #0B1220 !important; }
.mf-industries-nonprofit-and-public-sector-marketing .hover-dark:hover { color: #0A1626 !important; }
.mf-industries-nonprofit-and-public-sector-marketing .hover-outline-button:hover { border-color: #0A1626 !important; color: #0A1626 !important; }
.mf-industries-nonprofit-and-public-sector-marketing .hover-dark-button:hover { background: #0B1220 !important; color: #fff !important; }
      `}</style>
      <div className="mf-industries-nonprofit-and-public-sector-marketing" style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        {/* HERO */}
        <section style={{ borderBottom: "1px solid #E4E1D9" }}>
          <div style={{ maxWidth: "1320px", margin: "0 auto", width: "100%", padding: "clamp(40px,6vw,64px) clamp(18px,4vw,32px) clamp(64px,8vw,96px)", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,460px),1fr))", gap: "48px", alignItems: "stretch" }}>
            <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center", font: "500 12.5px 'IBM Plex Mono'", color: "#5B6675" }}>
                <Link className="hover-dark" href="/creative" style={{ color: "#5B6675" }}>
                  Creative Hub
                </Link>
                <span>
                  /
                </span>
                <Link className="hover-dark" href="/creative/industries/healthcare" style={{ color: "#5B6675" }}>
                  Industries
                </Link>
                <span>
                  /
                </span>
                <span style={{ color: "#0A1626" }}>
                  Nonprofit &amp; Public Sector Marketing
                </span>
              </div>
              <div style={{ marginTop: "28px" }}>
                <div style={{ font: "500 12.5px 'IBM Plex Mono'", letterSpacing: ".08em", color: "#0D5BD7" }}>
                  INDUSTRIES · NONPROFIT &amp; PUBLIC SECTOR MARKETING
                </div>
              </div>
              <h1 style={{ font: "800 clamp(42px,5.4vw,78px)/1.02 'Outfit'", letterSpacing: "-.04em", margin: "18px 0 0", textWrap: "balance" }}>
                Marketing that understands the people behind the <span style={{ color: "#FF5A4D" }}>decision.</span>
              </h1>
              <p style={{ fontSize: "19px", lineHeight: "1.6", color: "#4A5565", maxWidth: "580px", margin: "24px 0 0", textWrap: "pretty" }}>
                Nonprofits and public-sector organisations often need to communicate complex issues, build trust with diverse communities and make participation easier. Mind Frame develops clear, audience-aware communication that helps organisations explain their purpose, share information and encourage meaningful action.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "36px" }}>
                <Link
                  className="hover-yellow-button"
                  href="/creative/contact"
                  style={{ padding: "17px 24px", background: "#FFC400", color: "#0B1220", borderRadius: "6px", fontWeight: "600", fontSize: "16px", boxShadow: "0 8px 24px rgba(255,196,0,.3)" }}
                >
                  Talk to our team →
                </Link>
                <Link
                  className="hover-outline-button"
                  href="/creative/work"
                  style={{ padding: "17px 22px", border: "1.5px solid #C9C4B8", color: "#0A1626", borderRadius: "6px", fontWeight: "600", fontSize: "16px" }}
                >
                  See the work
                </Link>
              </div>
            </div>
            {/* Hero image — volunteers / community, free Unsplash licence */}
            <div style={{ position: "relative", minHeight: "440px" }}>
              <div style={{ overflow: "hidden", position: "absolute", inset: "0", borderRadius: "18px", background: "#E8E5DD" }}>
                <div
                  role="img"
                  aria-label="Volunteers working together on a community project"
                  style={{ position: "absolute", inset: "0", width: "100%", height: "100%", display: "block", backgroundImage: "url(\"/assets/industries/non-profit-1.jfif\"), url(\"https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1400&q=80\")", backgroundSize: "cover", backgroundPosition: "center", backgroundRepeat: "no-repeat" }}
                 />
              </div>
            </div>
          </div>
        </section>
        {/* MARKET CONTEXT */}
        <section style={{ background: "#0A1626", color: "#fff" }}>
          <div style={{ maxWidth: "1320px", margin: "0 auto", width: "100%", padding: "clamp(64px,8vw,104px) clamp(18px,4vw,32px)" }}>
            <div style={{ font: "500 12.5px 'IBM Plex Mono'", letterSpacing: ".08em", color: "#00BFA6" }}>
              01 — THE MARKET CONTEXT
            </div>
            <p style={{ font: "700 clamp(26px,3vw,42px)/1.22 'Outfit'", letterSpacing: "-.025em", margin: "16px 0 0", maxWidth: "1000px", textWrap: "balance" }}>
              Mind Frame develops clear, audience-aware communication that helps organisations explain their purpose, share information and encourage meaningful action.
            </p>
          </div>
        </section>
        {/* HOW WE HELP */}
        <section style={{ maxWidth: "1320px", margin: "0 auto", width: "100%", padding: "clamp(64px,8vw,104px) clamp(18px,4vw,32px) 0" }}>
          <div style={{ font: "500 12.5px 'IBM Plex Mono'", letterSpacing: ".08em", color: "#0D5BD7" }}>
            02 — HOW WE HELP
          </div>
          <h2 style={{ font: "800 clamp(32px,3.6vw,52px)/1.05 'Outfit'", letterSpacing: "-.035em", margin: "14px 0 0", maxWidth: "820px", textWrap: "balance", color: "inherit" }}>
            What matters in this market.
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,300px),1fr))", gap: "18px", marginTop: "40px" }}>
            <div style={{ background: "#fff", border: "1px solid #E1DDD3", borderRadius: "16px", padding: "28px", display: "flex", flexDirection: "column", gap: "12px", boxShadow: "inset 0 4px 0 #0D5BD7" }}>
              <span style={{ font: "500 12px 'IBM Plex Mono'", color: "#5B6675" }}>
                01
              </span>
              <h3 style={{ font: "700 22px/1.2 'Outfit'", margin: "0" }}>
                Make the purpose clear
              </h3>
              <p style={{ fontSize: "16px", lineHeight: "1.6", color: "#4A5565", margin: "0" }}>
                We translate the organisation&apos;s mission and programme priorities into messages that different audiences can understand and act on.
              </p>
            </div>
            <div style={{ background: "#fff", border: "1px solid #E1DDD3", borderRadius: "16px", padding: "28px", display: "flex", flexDirection: "column", gap: "12px", boxShadow: "inset 0 4px 0 #FF5A4D" }}>
              <span style={{ font: "500 12px 'IBM Plex Mono'", color: "#5B6675" }}>
                02
              </span>
              <h3 style={{ font: "700 22px/1.2 'Outfit'", margin: "0" }}>
                Design for access and inclusion
              </h3>
              <p style={{ fontSize: "16px", lineHeight: "1.6", color: "#4A5565", margin: "0" }}>
                Digital and campaign experiences should consider readability, accessibility, language needs and the practical context of the communities being served.
              </p>
            </div>
            <div style={{ background: "#fff", border: "1px solid #E1DDD3", borderRadius: "16px", padding: "28px", display: "flex", flexDirection: "column", gap: "12px", boxShadow: "inset 0 4px 0 #FFC400" }}>
              <span style={{ font: "500 12px 'IBM Plex Mono'", color: "#5B6675" }}>
                03
              </span>
              <h3 style={{ font: "700 22px/1.2 'Outfit'", margin: "0" }}>
                Support awareness and participation
              </h3>
              <p style={{ fontSize: "16px", lineHeight: "1.6", color: "#4A5565", margin: "0" }}>
                Campaigns can help communicate programmes, events, services, outreach and calls to action across digital and offline channels.
              </p>
            </div>
          </div>
        </section>
        {/* CAPABILITIES */}
        <section style={{ maxWidth: "1320px", margin: "0 auto", width: "100%", padding: "clamp(64px,8vw,104px) clamp(18px,4vw,32px) 0", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,420px),1fr))", gap: "40px 64px", alignItems: "start" }}>
          <div>
            <div style={{ font: "500 12.5px 'IBM Plex Mono'", letterSpacing: ".08em", color: "#0D5BD7" }}>
              03 — RELEVANT CAPABILITIES
            </div>
            <h2 style={{ font: "800 clamp(32px,3.6vw,52px)/1.05 'Outfit'", letterSpacing: "-.035em", margin: "14px 0 0", maxWidth: "480px", textWrap: "balance", color: "inherit" }}>
              The right mix for your business.
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,220px),1fr))", gap: "10px" }}>
            <div style={{ padding: "16px 18px", background: "#fff", border: "1px solid #E1DDD3", borderRadius: "12px", font: "600 15.5px 'Outfit'", display: "flex", justifyContent: "space-between", gap: "10px" }}>
              Brand and message strategy<span style={{ color: "#B0B6BF" }}>→</span>
            </div>
            <div style={{ padding: "16px 18px", background: "#fff", border: "1px solid #E1DDD3", borderRadius: "12px", font: "600 15.5px 'Outfit'", display: "flex", justifyContent: "space-between", gap: "10px" }}>
              Accessible web design<span style={{ color: "#B0B6BF" }}>→</span>
            </div>
            <div style={{ padding: "16px 18px", background: "#fff", border: "1px solid #E1DDD3", borderRadius: "12px", font: "600 15.5px 'Outfit'", display: "flex", justifyContent: "space-between", gap: "10px" }}>
              Public awareness campaigns<span style={{ color: "#B0B6BF" }}>→</span>
            </div>
            <div style={{ padding: "16px 18px", background: "#fff", border: "1px solid #E1DDD3", borderRadius: "12px", font: "600 15.5px 'Outfit'", display: "flex", justifyContent: "space-between", gap: "10px" }}>
              Community outreach creative<span style={{ color: "#B0B6BF" }}>→</span>
            </div>
            <div style={{ padding: "16px 18px", background: "#fff", border: "1px solid #E1DDD3", borderRadius: "12px", font: "600 15.5px 'Outfit'", display: "flex", justifyContent: "space-between", gap: "10px" }}>
              Social media<span style={{ color: "#B0B6BF" }}>→</span>
            </div>
            <div style={{ padding: "16px 18px", background: "#fff", border: "1px solid #E1DDD3", borderRadius: "12px", font: "600 15.5px 'Outfit'", display: "flex", justifyContent: "space-between", gap: "10px" }}>
              Video<span style={{ color: "#B0B6BF" }}>→</span>
            </div>
            <div style={{ padding: "16px 18px", background: "#fff", border: "1px solid #E1DDD3", borderRadius: "12px", font: "600 15.5px 'Outfit'", display: "flex", justifyContent: "space-between", gap: "10px" }}>
              Print and event communications<span style={{ color: "#B0B6BF" }}>→</span>
            </div>
          </div>
        </section>
        {/* FAQ */}
        <section style={{ maxWidth: "1320px", margin: "0 auto", width: "100%", padding: "clamp(64px,8vw,104px) clamp(18px,4vw,32px) 40px", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,380px),1fr))", gap: "40px 64px" }}>
          <div>
            <div style={{ font: "500 12.5px 'IBM Plex Mono'", letterSpacing: ".08em", color: "#0D5BD7" }}>
              04 — QUESTIONS
            </div>
            <h2 style={{ font: "800 clamp(32px,3.6vw,52px)/1.05 'Outfit'", letterSpacing: "-.035em", margin: "14px 0 0", maxWidth: "440px", textWrap: "balance", color: "inherit" }}>
              Nonprofit &amp; Public Sector Marketing, answered.
            </h2>
          </div>
          <div style={{ display: "grid", borderTop: "1.5px solid #0A1626" }}>
            <details style={{ borderBottom: "1px solid #D5D9E0" }}>
              <summary style={{ display: "flex", justifyContent: "space-between", gap: "16px", alignItems: "center", padding: "20px 0", font: "600 18px/1.35 'Outfit'" }}>
                What marketing challenges are common in nonprofit &amp; public sector?<span style={{ width: "30px", height: "30px", flex: "0 0 auto", borderRadius: "50%", border: "1.5px solid #0D5BD7", color: "#0D5BD7", display: "grid", placeItems: "center", fontSize: "17px" }}>+</span>
              </summary>
              <div style={{ padding: "0 46px 22px 0", fontSize: "16px", lineHeight: "1.6", color: "#4A5565" }}>
                Challenges vary by organisation, audience and market. Common priorities include clear positioning, trust, discoverability, useful information and a well-designed path to enquiry or participation.
              </div>
            </details>
            <details style={{ borderBottom: "1px solid #D5D9E0" }}>
              <summary style={{ display: "flex", justifyContent: "space-between", gap: "16px", alignItems: "center", padding: "20px 0", font: "600 18px/1.35 'Outfit'" }}>
                Which services can Mind Frame support?<span style={{ width: "30px", height: "30px", flex: "0 0 auto", borderRadius: "50%", border: "1.5px solid #0D5BD7", color: "#0D5BD7", display: "grid", placeItems: "center", fontSize: "17px" }}>+</span>
              </summary>
              <div style={{ padding: "0 46px 22px 0", fontSize: "16px", lineHeight: "1.6", color: "#4A5565" }}>
                The right mix may include brand strategy, creative, website and UX, SEO, paid media, content and production. The scope is shaped around the organisation&apos;s objectives.
              </div>
            </details>
            <details style={{ borderBottom: "1px solid #D5D9E0" }}>
              <summary style={{ display: "flex", justifyContent: "space-between", gap: "16px", alignItems: "center", padding: "20px 0", font: "600 18px/1.35 'Outfit'" }}>
                How do you measure marketing effectiveness?<span style={{ width: "30px", height: "30px", flex: "0 0 auto", borderRadius: "50%", border: "1.5px solid #0D5BD7", color: "#0D5BD7", display: "grid", placeItems: "center", fontSize: "17px" }}>+</span>
              </summary>
              <div style={{ padding: "0 46px 22px 0", fontSize: "16px", lineHeight: "1.6", color: "#4A5565" }}>
                Measurement should reflect the goal—such as relevant reach, qualified enquiries, appointment requests, engagement, participation or sales—using tracking appropriate to the organisation.
              </div>
            </details>
          </div>
        </section>
        {/* CTA */}
        <section style={{ padding: "0 clamp(18px,4vw,32px) clamp(56px,8vw,100px)" }}>
          <div style={{ maxWidth: "1320px", margin: "0 auto", background: "#FF5A4D", color: "#fff", borderRadius: "18px", padding: "clamp(36px,6vw,72px) clamp(22px,5vw,56px)", display: "flex", flexWrap: "wrap", gap: "28px", alignItems: "center", justifyContent: "space-between", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", right: "-80px", top: "-80px", width: "360px", height: "360px", borderRadius: "50%", border: "1px solid rgba(255,255,255,.3)" }} />
            <div style={{ position: "absolute", right: "30px", bottom: "-60px", width: "160px", height: "160px", borderRadius: "50%", background: "#FFC400" }} />
            <div style={{ position: "absolute", right: "150px", bottom: "-90px", width: "120px", height: "120px", borderRadius: "50%", background: "#0D5BD7" }} />
            <h2 style={{ position: "relative", font: "800 clamp(32px,3.8vw,54px)/1.04 'Outfit'", letterSpacing: "-.035em", margin: "0", maxWidth: "720px", textWrap: "balance" }}>
              Tell us about your nonprofit &amp; public sector organisation and the audience you need to reach.
            </h2>
            <Link
              className="hover-dark-button"
              href="/creative/contact"
              style={{ position: "relative", padding: "18px 26px", background: "#fff", color: "#0B1220", borderRadius: "8px", fontWeight: "600", fontSize: "16px" }}
            >
              Start the conversation →
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
