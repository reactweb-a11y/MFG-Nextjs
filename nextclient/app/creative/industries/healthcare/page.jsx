/* eslint-disable @next/next/no-img-element */
import Link from "next/link";

export const metadata = {
  title: "Healthcare Marketing Agency | Branding & Patient Engagement",
  description: "Build trust and improve patient discovery with healthcare branding, digital marketing and compliant communications from Mind Frame Global.",
};

// Standalone static page. All content and styles are defined in this file.
export default function HealthcarePage() {
  return (
    <>
      <style>{`
@import url("https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=IBM+Plex+Mono:wght@400;500&display=swap");

.mf-industries-healthcare {
  background: #F4F2ED;
  color: #0A1626;
  font-family: 'Outfit', system-ui, sans-serif;
  -webkit-font-smoothing: antialiased;
}
body:has(.mf-industries-healthcare) { margin: 0; }
.mf-industries-healthcare, .mf-industries-healthcare * { box-sizing: border-box; }
.mf-industries-healthcare a { color: #0D5BD7; text-decoration: none; cursor: pointer; }
.mf-industries-healthcare a:hover { color: #0A1626; }
.mf-industries-healthcare details summary { list-style: none; cursor: pointer; }
.mf-industries-healthcare details summary::-webkit-details-marker { display: none; }
.mf-industries-healthcare input::placeholder, .mf-industries-healthcare textarea::placeholder { color: #8A93A0; }
.mf-industries-healthcare .hover-yellow-button:hover { background: #F0B400 !important; color: #0B1220 !important; }
.mf-industries-healthcare .hover-dark:hover { color: #0A1626 !important; }
.mf-industries-healthcare .hover-outline-button:hover { border-color: #0A1626 !important; color: #0A1626 !important; }
.mf-industries-healthcare .hover-dark-button:hover { background: #0B1220 !important; color: #fff !important; }
      `}</style>
      <div className="mf-industries-healthcare" style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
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
                <Link className="hover-dark" href="/creative" style={{ color: "#5B6675" }}>
                  Industries
                </Link>
                <span>
                  /
                </span>
                <span style={{ color: "#0A1626" }}>
                  Healthcare
                </span>
              </div>
              <div style={{ marginTop: "28px" }}>
                <div style={{ font: "500 12.5px 'IBM Plex Mono'", letterSpacing: ".08em", color: "#0D5BD7" }}>
                  INDUSTRIES · HEALTHCARE &amp; LIFE SCIENCES
                </div>
              </div>
              <h1 style={{ font: "800 clamp(42px,5.2vw,76px)/1.02 'Outfit'", letterSpacing: "-.04em", margin: "18px 0 0", textWrap: "balance" }}>
                Marketing that understands the <span style={{ color: "#FF5A4D" }}>people</span> behind the decision.
              </h1>
              <p style={{ fontSize: "19px", lineHeight: "1.6", color: "#4A5565", maxWidth: "560px", margin: "24px 0 0", textWrap: "pretty" }}>
                Healthcare brands must communicate with clarity, credibility and care. Mind Frame helps healthcare organisations build consistent identities, explain services clearly and create digital journeys that make relevant information easier to find.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "36px" }}>
                <Link
                  className="hover-yellow-button"
                  href="/creative/contact"
                  style={{ padding: "17px 24px", background: "#FFC400", color: "#0B1220", borderRadius: "6px", fontWeight: "600", fontSize: "16px", boxShadow: "0 8px 24px rgba(255,196,0,.3)" }}
                >
                  Talk to our healthcare team →
                </Link>
                <Link
                  className="hover-outline-button"
                  href="/creative/work"
                  style={{ padding: "17px 22px", border: "1.5px solid #C9C4B8", color: "#0A1626", borderRadius: "6px", fontWeight: "600", fontSize: "16px" }}
                >
                  Relevant work
                </Link>
              </div>
            </div>
            <div style={{ position: "relative", minHeight: "460px" }}>
              <div style={{ position: "absolute", overflow: "hidden", inset: "0", borderRadius: "18px", background: "#E8E5DD" }}>
                <img
                  src="/assets/industries/healthcare-1.jpg"
                  alt="Doctor with a stethoscope examining a smiling patient"
                  style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                 />
              </div>
              <div style={{ position: "absolute", left: "-14px", bottom: "28px", background: "#0A1626", color: "#fff", borderRadius: "14px", padding: "18px 20px", maxWidth: "280px", boxShadow: "0 20px 40px rgba(10,22,38,.25)", pointerEvents: "none" }}>
                <div style={{ font: "500 11px 'IBM Plex Mono'", letterSpacing: ".08em", color: "#00BFA6" }}>
                  WHO WE SPEAK TO
                </div>
                <div style={{ font: "600 16px/1.45 'Outfit'", marginTop: "8px" }}>
                  Patients · Caregivers · Clinicians · Referral audiences
                </div>
              </div>
            </div>
          </div>
        </section>
        <section style={{ background: "#0A1626", color: "#fff" }}>
          <div style={{ maxWidth: "1320px", margin: "0 auto", width: "100%", padding: "clamp(64px,8vw,104px) clamp(18px,4vw,32px)" }}>
            <div style={{ font: "500 12.5px 'IBM Plex Mono'", letterSpacing: ".08em", color: "#00BFA6" }}>
              01 — THE MARKET CONTEXT
            </div>
            <p style={{ font: "700 clamp(26px,3vw,42px)/1.2 'Outfit'", letterSpacing: "-.025em", margin: "16px 0 0", maxWidth: "980px", textWrap: "balance" }}>
              Patients and caregivers often research providers, compare options and look for reassurance <span style={{ color: "#FFC400" }}>before taking action.</span>
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,220px),1fr))", gap: "0", marginTop: "48px", borderTop: "1px solid rgba(255,255,255,.15)" }}>
              <div style={{ padding: "24px 24px 0 0", display: "flex", flexDirection: "column", gap: "10px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#0D5BD7" }} />
                  <span style={{ font: "500 11.5px 'IBM Plex Mono'", color: "rgba(255,255,255,.5)" }}>
                    STAGE 01
                  </span>
                </div>
                <div style={{ font: "700 21px 'Outfit'" }}>
                  Research
                </div>
                <div style={{ fontSize: "15px", lineHeight: "1.55", color: "rgba(255,255,255,.65)" }}>
                  Looking for providers and information
                </div>
              </div>
              <div style={{ padding: "24px 24px 0 0", display: "flex", flexDirection: "column", gap: "10px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#FF5A4D" }} />
                  <span style={{ font: "500 11.5px 'IBM Plex Mono'", color: "rgba(255,255,255,.5)" }}>
                    STAGE 02
                  </span>
                </div>
                <div style={{ font: "700 21px 'Outfit'" }}>
                  Compare
                </div>
                <div style={{ fontSize: "15px", lineHeight: "1.55", color: "rgba(255,255,255,.65)" }}>
                  Weighing options, credentials and reviews
                </div>
              </div>
              <div style={{ padding: "24px 24px 0 0", display: "flex", flexDirection: "column", gap: "10px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#FFC400" }} />
                  <span style={{ font: "500 11.5px 'IBM Plex Mono'", color: "rgba(255,255,255,.5)" }}>
                    STAGE 03
                  </span>
                </div>
                <div style={{ font: "700 21px 'Outfit'" }}>
                  Seek reassurance
                </div>
                <div style={{ fontSize: "15px", lineHeight: "1.55", color: "rgba(255,255,255,.65)" }}>
                  Checking clarity, care and credibility
                </div>
              </div>
              <div style={{ padding: "24px 24px 0 0", display: "flex", flexDirection: "column", gap: "10px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#00BFA6" }} />
                  <span style={{ font: "500 11.5px 'IBM Plex Mono'", color: "rgba(255,255,255,.5)" }}>
                    STAGE 04
                  </span>
                </div>
                <div style={{ font: "700 21px 'Outfit'" }}>
                  Take action
                </div>
                <div style={{ fontSize: "15px", lineHeight: "1.55", color: "rgba(255,255,255,.65)" }}>
                  Enquiring, booking or referring
                </div>
              </div>
            </div>
          </div>
        </section>
        <section style={{ maxWidth: "1320px", margin: "0 auto", width: "100%", padding: "clamp(64px,8vw,104px) clamp(18px,4vw,32px) 0" }}>
          <div style={{ font: "500 12.5px 'IBM Plex Mono'", letterSpacing: ".08em", color: "#0D5BD7" }}>
            02 — HOW WE HELP
          </div>
          <h2 style={{ font: "800 clamp(32px,3.6vw,52px)/1.05 'Outfit'", letterSpacing: "-.035em", margin: "14px 0 0", maxWidth: "820px", textWrap: "balance", color: "inherit" }}>
            Clarity, trust and an easy next step.
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,320px),1fr))", gap: "20px", marginTop: "40px" }}>
            <div style={{ background: "#fff", border: "1px solid #E1DDD3", borderRadius: "16px", padding: "30px", display: "flex", flexDirection: "column", gap: "14px", boxShadow: "inset 0 4px 0 #0D5BD7" }}>
              <span style={{ font: "500 12px 'IBM Plex Mono'", color: "#5B6675" }}>
                01
              </span>
              <h3 style={{ font: "700 24px/1.2 'Outfit'", letterSpacing: "-.015em", margin: "0" }}>
                Patient-first communication
              </h3>
              <p style={{ fontSize: "16px", lineHeight: "1.6", color: "#4A5565", margin: "0" }}>
                We shape messaging around the needs of patients, caregivers, clinicians and referral audiences. Content should be clear, accessible and reviewed for clinical and regulatory accuracy by the client’s qualified teams.
              </p>
            </div>
            <div style={{ background: "#fff", border: "1px solid #E1DDD3", borderRadius: "16px", padding: "30px", display: "flex", flexDirection: "column", gap: "14px", boxShadow: "inset 0 4px 0 #FF5A4D" }}>
              <span style={{ font: "500 12px 'IBM Plex Mono'", color: "#5B6675" }}>
                02
              </span>
              <h3 style={{ font: "700 24px/1.2 'Outfit'", letterSpacing: "-.015em", margin: "0" }}>
                Brand trust across touchpoints
              </h3>
              <p style={{ fontSize: "16px", lineHeight: "1.6", color: "#4A5565", margin: "0" }}>
                From identity and website experience to educational content and campaigns, we help create a consistent experience that reflects the organisation’s standards and values.
              </p>
            </div>
            <div style={{ background: "#fff", border: "1px solid #E1DDD3", borderRadius: "16px", padding: "30px", display: "flex", flexDirection: "column", gap: "14px", boxShadow: "inset 0 4px 0 #00BFA6" }}>
              <span style={{ font: "500 12px 'IBM Plex Mono'", color: "#5B6675" }}>
                03
              </span>
              <h3 style={{ font: "700 24px/1.2 'Outfit'", letterSpacing: "-.015em", margin: "0" }}>
                Discovery and appointment journeys
              </h3>
              <p style={{ fontSize: "16px", lineHeight: "1.6", color: "#4A5565", margin: "0" }}>
                Search visibility, local information, landing pages and carefully planned campaigns can help people find the right service and understand the next step.
              </p>
            </div>
          </div>
        </section>
        <section style={{ maxWidth: "1320px", margin: "0 auto", width: "100%", padding: "clamp(64px,8vw,104px) clamp(18px,4vw,32px) 0" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,420px),1fr))", gap: "40px 64px", alignItems: "start" }}>
            <div>
              <div style={{ font: "500 12.5px 'IBM Plex Mono'", letterSpacing: ".08em", color: "#0D5BD7" }}>
                03 — RELEVANT CAPABILITIES
              </div>
              <h2 style={{ font: "800 clamp(32px,3.6vw,52px)/1.05 'Outfit'", letterSpacing: "-.035em", margin: "14px 0 0", maxWidth: "480px", textWrap: "balance", color: "inherit" }}>
                The right mix for your organisation.
              </h2>
              <p style={{ fontSize: "17px", lineHeight: "1.6", color: "#4A5565", margin: "20px 0 0", maxWidth: "480px" }}>
                The scope is shaped around the organisation’s objectives, and measurement reflects the goal: relevant reach, qualified enquiries, appointment requests, engagement or participation.
              </p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,220px),1fr))", gap: "10px" }}>
              <div style={{ padding: "16px 18px", background: "#fff", border: "1px solid #E1DDD3", borderRadius: "12px", font: "600 15.5px 'Outfit'", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px" }}>
                Provider &amp; health-system branding<span style={{ color: "#B0B6BF" }}>→</span>
              </div>
              <div style={{ padding: "16px 18px", background: "#fff", border: "1px solid #E1DDD3", borderRadius: "12px", font: "600 15.5px 'Outfit'", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px" }}>
                Clinic &amp; service-line branding<span style={{ color: "#B0B6BF" }}>→</span>
              </div>
              <div style={{ padding: "16px 18px", background: "#fff", border: "1px solid #E1DDD3", borderRadius: "12px", font: "600 15.5px 'Outfit'", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px" }}>
                Website &amp; UX<span style={{ color: "#B0B6BF" }}>→</span>
              </div>
              <div style={{ padding: "16px 18px", background: "#fff", border: "1px solid #E1DDD3", borderRadius: "12px", font: "600 15.5px 'Outfit'", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px" }}>
                Local SEO<span style={{ color: "#B0B6BF" }}>→</span>
              </div>
              <div style={{ padding: "16px 18px", background: "#fff", border: "1px solid #E1DDD3", borderRadius: "12px", font: "600 15.5px 'Outfit'", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px" }}>
                Content strategy<span style={{ color: "#B0B6BF" }}>→</span>
              </div>
              <div style={{ padding: "16px 18px", background: "#fff", border: "1px solid #E1DDD3", borderRadius: "12px", font: "600 15.5px 'Outfit'", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px" }}>
                Paid search &amp; social<span style={{ color: "#B0B6BF" }}>→</span>
              </div>
              <div style={{ padding: "16px 18px", background: "#fff", border: "1px solid #E1DDD3", borderRadius: "12px", font: "600 15.5px 'Outfit'", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px" }}>
                Campaign creative<span style={{ color: "#B0B6BF" }}>→</span>
              </div>
              <div style={{ padding: "16px 18px", background: "#fff", border: "1px solid #E1DDD3", borderRadius: "12px", font: "600 15.5px 'Outfit'", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px" }}>
                Video &amp; patient education<span style={{ color: "#B0B6BF" }}>→</span>
              </div>
            </div>
          </div>
          <div style={{ marginTop: "24px", display: "flex", gap: "16px", alignItems: "flex-start", padding: "22px 24px", borderRadius: "14px", background: "#0A1626", color: "#fff" }}>
            <span style={{ width: "30px", height: "30px", borderRadius: "8px", background: "#00BFA6", color: "#0A1626", display: "grid", placeItems: "center", fontWeight: "700", flex: "0 0 auto" }}>
              ✓
            </span>
            <div style={{ fontSize: "15.5px", lineHeight: "1.55", color: "rgba(255,255,255,.85)" }}>
              <b style={{ color: "#fff" }}>Reviewed by your experts.</b> Healthcare content should be checked for clinical and regulatory accuracy by your organisation’s qualified teams before it is published.
            </div>
          </div>
        </section>
        <section style={{ maxWidth: "1320px", margin: "0 auto", width: "100%", padding: "clamp(64px,8vw,104px) clamp(18px,4vw,32px) 0", paddingBottom: "40px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,380px),1fr))", gap: "40px 64px" }}>
            <div>
              <div style={{ font: "500 12.5px 'IBM Plex Mono'", letterSpacing: ".08em", color: "#0D5BD7" }}>
                04 — QUESTIONS
              </div>
              <h2 style={{ font: "800 clamp(32px,3.6vw,52px)/1.05 'Outfit'", letterSpacing: "-.035em", margin: "14px 0 0", maxWidth: "420px", textWrap: "balance", color: "inherit" }}>
                Healthcare marketing, answered.
              </h2>
            </div>
            <div style={{ display: "grid", borderTop: "1.5px solid #0A1626" }}>
              <details style={{ borderBottom: "1px solid #D5D9E0" }}>
                <summary style={{ display: "flex", justifyContent: "space-between", gap: "16px", alignItems: "center", padding: "20px 0", font: "600 18px/1.35 'Outfit'" }}>
                  What marketing challenges are common in healthcare?<span style={{ width: "30px", height: "30px", flex: "0 0 auto", borderRadius: "50%", border: "1.5px solid #0D5BD7", color: "#0D5BD7", display: "grid", placeItems: "center", fontSize: "17px" }}>+</span>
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
                  The right mix may include brand strategy, creative, website and UX, SEO, paid media, content and production. The scope is shaped around the organisation’s objectives.
                </div>
              </details>
              <details style={{ borderBottom: "1px solid #D5D9E0" }}>
                <summary style={{ display: "flex", justifyContent: "space-between", gap: "16px", alignItems: "center", padding: "20px 0", font: "600 18px/1.35 'Outfit'" }}>
                  How do you measure marketing effectiveness?<span style={{ width: "30px", height: "30px", flex: "0 0 auto", borderRadius: "50%", border: "1.5px solid #0D5BD7", color: "#0D5BD7", display: "grid", placeItems: "center", fontSize: "17px" }}>+</span>
                </summary>
                <div style={{ padding: "0 46px 22px 0", fontSize: "16px", lineHeight: "1.6", color: "#4A5565" }}>
                  Measurement should reflect the goal, such as relevant reach, qualified enquiries, appointment requests, engagement, participation or sales, using tracking appropriate to the organisation.
                </div>
              </details>
            </div>
          </div>
        </section>
        <section style={{ padding: "0 clamp(18px,4vw,32px) clamp(56px,8vw,100px)" }}>
          <div style={{ maxWidth: "1320px", margin: "0 auto", background: "#FF5A4D", color: "#fff", borderRadius: "18px", padding: "clamp(36px,6vw,72px) clamp(22px,5vw,56px)", display: "flex", flexWrap: "wrap", gap: "28px", alignItems: "center", justifyContent: "space-between", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", right: "-80px", top: "-80px", width: "360px", height: "360px", borderRadius: "50%", border: "1px solid rgba(255,255,255,.3)" }} />
            <div style={{ position: "absolute", right: "30px", bottom: "-60px", width: "160px", height: "160px", borderRadius: "50%", background: "#FFC400" }} />
            <div style={{ position: "absolute", right: "150px", bottom: "-90px", width: "120px", height: "120px", borderRadius: "50%", background: "#0D5BD7" }} />
            <h2 style={{ position: "relative", font: "800 clamp(32px,3.8vw,54px)/1.04 'Outfit'", letterSpacing: "-.035em", margin: "0", maxWidth: "720px", textWrap: "balance" }}>
              Tell us about your healthcare organisation and the audience you need to reach.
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
