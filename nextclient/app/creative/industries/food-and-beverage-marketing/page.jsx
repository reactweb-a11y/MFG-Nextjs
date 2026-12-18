/* eslint-disable @next/next/no-img-element */
import Link from "next/link";

export const metadata = {
  title: "Food & Beverage Marketing Agency | Brand, Creative & Campaigns",
  description: "Build appetite and brand preference through food and beverage branding, packaging, campaigns and digital marketing from Mind Frame Global.",
};

// Standalone static page. All content and styles are defined in this file.
export default function FoodAndBeverageMarketingPage() {
  return (
    <>
      <style>{`
@import url("https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=IBM+Plex+Mono:wght@400;500&display=swap");

.mf-industries-food-and-beverage-marketing {
  background: #F4F2ED;
  color: #0A1626;
  font-family: 'Outfit', system-ui, sans-serif;
  -webkit-font-smoothing: antialiased;
}
body:has(.mf-industries-food-and-beverage-marketing) { margin: 0; }
.mf-industries-food-and-beverage-marketing, .mf-industries-food-and-beverage-marketing * { box-sizing: border-box; }
.mf-industries-food-and-beverage-marketing a { color: #0D5BD7; text-decoration: none; cursor: pointer; }
.mf-industries-food-and-beverage-marketing a:hover { color: #0A1626; }
.mf-industries-food-and-beverage-marketing details summary { list-style: none; cursor: pointer; }
.mf-industries-food-and-beverage-marketing details summary::-webkit-details-marker { display: none; }
.mf-industries-food-and-beverage-marketing input::placeholder, .mf-industries-food-and-beverage-marketing textarea::placeholder { color: #8A93A0; }
.mf-industries-food-and-beverage-marketing .hover-yellow-button:hover { background: #F0B400 !important; color: #0B1220 !important; }
.mf-industries-food-and-beverage-marketing .hover-dark:hover { color: #0A1626 !important; }
.mf-industries-food-and-beverage-marketing .hover-outline-button:hover { border-color: #0A1626 !important; color: #0A1626 !important; }
.mf-industries-food-and-beverage-marketing .hover-dark-button:hover { background: #0B1220 !important; color: #fff !important; }
      `}</style>
      <div className="mf-industries-food-and-beverage-marketing" style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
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
                  Food &amp; Beverage Marketing
                </span>
              </div>
              <div style={{ marginTop: "28px" }}>
                <div style={{ font: "500 12.5px 'IBM Plex Mono'", letterSpacing: ".08em", color: "#0D5BD7" }}>
                  INDUSTRIES · FOOD &amp; BEVERAGE MARKETING
                </div>
              </div>
              <h1 style={{ font: "800 clamp(42px,5.4vw,78px)/1.02 'Outfit'", letterSpacing: "-.04em", margin: "18px 0 0", textWrap: "balance" }}>
                Marketing that understands the people behind the <span style={{ color: "#FF5A4D" }}>decision.</span>
              </h1>
              <p style={{ fontSize: "19px", lineHeight: "1.6", color: "#4A5565", maxWidth: "580px", margin: "24px 0 0", textWrap: "pretty" }}>
                Food and beverage choices are shaped by appetite, habit, convenience, price, culture and visual appeal. Brands need to stand out quickly while making the product, experience and reason to choose clear. Mind Frame connects brand identity, campaign creative and digital communication to help food businesses build recognition and encourage trial and repeat engagement.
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
            <div style={{ position: "relative", minHeight: "440px" }}>
              <div style={{ position: "absolute", overflow: "hidden", inset: "0", borderRadius: "18px", background: "#E8E5DD" }}>
                <img
                  src="/assets/industries/food-1.jpg"
                  alt="Restaurant staff and patrons interacting in a lively dining space"
                  style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                 />
              </div>
            </div>
          </div>
        </section>
        <section style={{ background: "#0A1626", color: "#fff" }}>
          <div style={{ maxWidth: "1320px", margin: "0 auto", width: "100%", padding: "clamp(64px,8vw,104px) clamp(18px,4vw,32px)" }}>
            <div style={{ font: "500 12.5px 'IBM Plex Mono'", letterSpacing: ".08em", color: "#00BFA6" }}>
              01 — THE MARKET CONTEXT
            </div>
            <p style={{ font: "700 clamp(26px,3vw,42px)/1.22 'Outfit'", letterSpacing: "-.025em", margin: "16px 0 0", maxWidth: "1000px", textWrap: "balance" }}>
              Brands need to stand out quickly while making the product, experience and reason to choose clear.
            </p>
          </div>
        </section>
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
                Make the offer instantly understood
              </h3>
              <p style={{ fontSize: "16px", lineHeight: "1.6", color: "#4A5565", margin: "0" }}>
                We develop product and brand communication that highlights the most relevant reasons to choose, from ingredients and experience to convenience and occasion.
              </p>
            </div>
            <div style={{ background: "#fff", border: "1px solid #E1DDD3", borderRadius: "16px", padding: "28px", display: "flex", flexDirection: "column", gap: "12px", boxShadow: "inset 0 4px 0 #FF5A4D" }}>
              <span style={{ font: "500 12px 'IBM Plex Mono'", color: "#5B6675" }}>
                02
              </span>
              <h3 style={{ font: "700 22px/1.2 'Outfit'", margin: "0" }}>
                Bring the brand to life
              </h3>
              <p style={{ fontSize: "16px", lineHeight: "1.6", color: "#4A5565", margin: "0" }}>
                Packaging, menus, photography direction, social content, video and in-store communication can work together as a recognisable brand system.
              </p>
            </div>
            <div style={{ background: "#fff", border: "1px solid #E1DDD3", borderRadius: "16px", padding: "28px", display: "flex", flexDirection: "column", gap: "12px", boxShadow: "inset 0 4px 0 #FFC400" }}>
              <span style={{ font: "500 12px 'IBM Plex Mono'", color: "#5B6675" }}>
                03
              </span>
              <h3 style={{ font: "700 22px/1.2 'Outfit'", margin: "0" }}>
                Connect campaigns to action
              </h3>
              <p style={{ fontSize: "16px", lineHeight: "1.6", color: "#4A5565", margin: "0" }}>
                Digital campaigns, local discovery and promotional communication can support store visits, orders, launches and seasonal activity.
              </p>
            </div>
          </div>
        </section>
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
              Restaurant and food brand identity<span style={{ color: "#B0B6BF" }}>→</span>
            </div>
            <div style={{ padding: "16px 18px", background: "#fff", border: "1px solid #E1DDD3", borderRadius: "12px", font: "600 15.5px 'Outfit'", display: "flex", justifyContent: "space-between", gap: "10px" }}>
              Packaging and menu design<span style={{ color: "#B0B6BF" }}>→</span>
            </div>
            <div style={{ padding: "16px 18px", background: "#fff", border: "1px solid #E1DDD3", borderRadius: "12px", font: "600 15.5px 'Outfit'", display: "flex", justifyContent: "space-between", gap: "10px" }}>
              Campaign ideation<span style={{ color: "#B0B6BF" }}>→</span>
            </div>
            <div style={{ padding: "16px 18px", background: "#fff", border: "1px solid #E1DDD3", borderRadius: "12px", font: "600 15.5px 'Outfit'", display: "flex", justifyContent: "space-between", gap: "10px" }}>
              Social media creative<span style={{ color: "#B0B6BF" }}>→</span>
            </div>
            <div style={{ padding: "16px 18px", background: "#fff", border: "1px solid #E1DDD3", borderRadius: "12px", font: "600 15.5px 'Outfit'", display: "flex", justifyContent: "space-between", gap: "10px" }}>
              Paid social<span style={{ color: "#B0B6BF" }}>→</span>
            </div>
            <div style={{ padding: "16px 18px", background: "#fff", border: "1px solid #E1DDD3", borderRadius: "12px", font: "600 15.5px 'Outfit'", display: "flex", justifyContent: "space-between", gap: "10px" }}>
              Local search<span style={{ color: "#B0B6BF" }}>→</span>
            </div>
            <div style={{ padding: "16px 18px", background: "#fff", border: "1px solid #E1DDD3", borderRadius: "12px", font: "600 15.5px 'Outfit'", display: "flex", justifyContent: "space-between", gap: "10px" }}>
              Video and TVC production<span style={{ color: "#B0B6BF" }}>→</span>
            </div>
            <div style={{ padding: "16px 18px", background: "#fff", border: "1px solid #E1DDD3", borderRadius: "12px", font: "600 15.5px 'Outfit'", display: "flex", justifyContent: "space-between", gap: "10px" }}>
              Print and outdoor<span style={{ color: "#B0B6BF" }}>→</span>
            </div>
          </div>
        </section>
        <section style={{ maxWidth: "1320px", margin: "0 auto", width: "100%", padding: "clamp(64px,8vw,104px) clamp(18px,4vw,32px) 40px", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,380px),1fr))", gap: "40px 64px" }}>
          <div>
            <div style={{ font: "500 12.5px 'IBM Plex Mono'", letterSpacing: ".08em", color: "#0D5BD7" }}>
              04 — QUESTIONS
            </div>
            <h2 style={{ font: "800 clamp(32px,3.6vw,52px)/1.05 'Outfit'", letterSpacing: "-.035em", margin: "14px 0 0", maxWidth: "440px", textWrap: "balance", color: "inherit" }}>
              Food &amp; Beverage Marketing, answered.
            </h2>
          </div>
          <div style={{ display: "grid", borderTop: "1.5px solid #0A1626" }}>
            <details style={{ borderBottom: "1px solid #D5D9E0" }}>
              <summary style={{ display: "flex", justifyContent: "space-between", gap: "16px", alignItems: "center", padding: "20px 0", font: "600 18px/1.35 'Outfit'" }}>
                What marketing challenges are common in food &amp; beverage?<span style={{ width: "30px", height: "30px", flex: "0 0 auto", borderRadius: "50%", border: "1.5px solid #0D5BD7", color: "#0D5BD7", display: "grid", placeItems: "center", fontSize: "17px" }}>+</span>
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
        <section style={{ padding: "0 clamp(18px,4vw,32px) clamp(56px,8vw,100px)" }}>
          <div style={{ maxWidth: "1320px", margin: "0 auto", background: "#FF5A4D", color: "#fff", borderRadius: "18px", padding: "clamp(36px,6vw,72px) clamp(22px,5vw,56px)", display: "flex", flexWrap: "wrap", gap: "28px", alignItems: "center", justifyContent: "space-between", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", right: "-80px", top: "-80px", width: "360px", height: "360px", borderRadius: "50%", border: "1px solid rgba(255,255,255,.3)" }} />
            <div style={{ position: "absolute", right: "30px", bottom: "-60px", width: "160px", height: "160px", borderRadius: "50%", background: "#FFC400" }} />
            <div style={{ position: "absolute", right: "150px", bottom: "-90px", width: "120px", height: "120px", borderRadius: "50%", background: "#0D5BD7" }} />
            <h2 style={{ position: "relative", font: "800 clamp(32px,3.8vw,54px)/1.04 'Outfit'", letterSpacing: "-.035em", margin: "0", maxWidth: "720px", textWrap: "balance" }}>
              Tell us about your food &amp; beverage organisation and the audience you need to reach.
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
