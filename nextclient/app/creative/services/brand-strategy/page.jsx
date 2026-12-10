import Link from "next/link";
import TopBreadcrumbs from "@/components/common/service-inner/TopBreadcrumbs";
import SelectedWork from "@/components/common/service-inner/SelectedWork";
import Questions from "@/components/common/service-inner/Questions";
import Related from "@/components/common/service-inner/Related";
import TalkToOurTeam from "@/components/common/service-inner/TalkToOurTeam";
export const metadata = { "title": "Brand Strategy Agency | Positioning, Research & Messaging", "description": "Clarify your market position, audience, value proposition and brand story with Mind Frame Global’s brand strategy services." };
const service = {
  hero: {
    name: "Brand Strategy",
    eyebrow: "SERVICES · BRAND STRATEGY",
    title: "Know what you stand for, and why it ",
    highlight: "matters.",
    dark: false,
    large: true
  },
  questions: {
    heading: "Brand strategy, answered.",
    number: "04",
    items: [
      {
        question: "What does a brand strategy include?",
        answer: "Depending on the engagement, it can include audience and competitor review, positioning, value proposition, brand promise, messaging and tone-of-voice direction."
      },
      {
        question: "When should a business invest in brand strategy?",
        answer: "It is especially useful when launching, entering a new market, repositioning, merging brands, expanding a portfolio or struggling to communicate a clear difference."
      },
      {
        question: "Is brand strategy different from brand identity?",
        answer: "Yes. Strategy defines the brand’s direction and meaning; identity expresses that direction through visual and verbal systems."
      }
    ]
  },
  related: [
    {
      category: "BRANDING",
      title: "Brand Identity",
      href: "/creative/services/brand-identity"
    },
    {
      category: "BRANDING",
      title: "Brand Architecture",
      href: "/creative/services/brand-architecture"
    },
    {
      category: "BRANDING",
      title: "Campaign Ideation",
      href: "/creative/services/campaign-ideation"
    }
  ],
  cta: {
    heading: "Need clarity before your next brand or marketing investment?",
    label: "Talk to our team →"
  }
};
export default function Page() {
    return (
        <main>
            <section style={{ position: "relative", overflow: "hidden", borderBottom: "1px solid #E4E1D9" }}>
                <div style={{ maxWidth: "1320px", margin: "0 auto", width: "100%", padding: "clamp(40px,6vw,64px) clamp(18px,4vw,32px) clamp(64px,8vw,96px)", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,480px),1fr))", gap: "56px", alignItems: "center" }}>
                    <div>
                        <TopBreadcrumbs {...service.hero}/>
                        <p style={{ fontSize: "19px", lineHeight: 1.6, color: "#4A5565", maxWidth: "560px", margin: "24px 0 0", textWrap: "pretty" }}>{" Brand strategy gives a business a clear foundation for how it presents itself and competes. Mind Frame helps organisations understand their audience, define meaningful differentiation and express a consistent value proposition, connecting business ambition with the perceptions and needs of the people a brand wants to reach."}</p>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "36px" }}>
                            <Link style={{ padding: "17px 24px", background: "#FFC400", color: "#0B1220", borderRadius: "6px", fontWeight: 600, fontSize: "16px", boxShadow: "0 8px 24px rgba(255,196,0,.3)" }} href={"/creative/contact"}>{"Start a strategy conversation →"}</Link>
                            <Link style={{ padding: "17px 22px", border: "1.5px solid #C9C4B8", color: "#0A1626", borderRadius: "6px", fontWeight: 600, fontSize: "16px" }} href={"/creative/work"}>{"See brand work"}</Link>
                        </div>
                    </div>
                    <div style={{ position: "relative", height: "440px", maxWidth: "520px", width: "100%", justifySelf: "center" }}>
                        <div style={{ position: "absolute", left: "0%", top: "0%", width: "64%", height: "42%", borderRadius: "18px", background: "#FFC400", color: "#0B1220", padding: "20px 22px", display: "flex", flexDirection: "column", justifyContent: "space-between", boxShadow: "0 24px 50px rgba(10,22,38,.18)" }}>
                            <span style={{ font: "500 11.5px 'IBM Plex Mono'", letterSpacing: ".1em" }}>{"04 · MESSAGE"}</span>
                            <span style={{ height: "6px", width: "40%", borderRadius: "3px", background: "currentColor", opacity: 0.35 }}>
                            </span>
                        </div>
                        <div style={{ position: "absolute", left: "9%", top: "16%", width: "64%", height: "42%", borderRadius: "18px", background: "#FF5A4D", color: "#fff", padding: "20px 22px", display: "flex", flexDirection: "column", justifyContent: "space-between", boxShadow: "0 24px 50px rgba(10,22,38,.18)" }}>
                            <span style={{ font: "500 11.5px 'IBM Plex Mono'", letterSpacing: ".1em" }}>{"03 · PROMISE"}</span>
                            <span style={{ height: "6px", width: "52%", borderRadius: "3px", background: "currentColor", opacity: 0.35 }}>
                            </span>
                        </div>
                        <div style={{ position: "absolute", left: "18%", top: "32%", width: "64%", height: "42%", borderRadius: "18px", background: "#0D5BD7", color: "#fff", padding: "20px 22px", display: "flex", flexDirection: "column", justifyContent: "space-between", boxShadow: "0 24px 50px rgba(10,22,38,.18)" }}>
                            <span style={{ font: "500 11.5px 'IBM Plex Mono'", letterSpacing: ".1em" }}>{"02 · POSITION"}</span>
                            <span style={{ height: "6px", width: "64%", borderRadius: "3px", background: "currentColor", opacity: 0.35 }}>
                            </span>
                        </div>
                        <div style={{ position: "absolute", left: "27%", top: "48%", width: "64%", height: "42%", borderRadius: "18px", background: "#0A1626", color: "#fff", padding: "20px 22px", display: "flex", flexDirection: "column", justifyContent: "space-between", boxShadow: "0 24px 50px rgba(10,22,38,.18)" }}>
                            <span style={{ font: "500 11.5px 'IBM Plex Mono'", letterSpacing: ".1em" }}>{"01 · AUDIENCE"}</span>
                            <span style={{ height: "6px", width: "76%", borderRadius: "3px", background: "currentColor", opacity: 0.35 }}>
                            </span>
                        </div>
                        <div style={{ position: "absolute", right: 0, bottom: "2%", padding: "14px 18px", background: "#fff", border: "1px solid #E1DDD3", borderRadius: "12px", font: "500 12px/1.5 'IBM Plex Mono'", color: "#5B6675", boxShadow: "0 14px 30px rgba(10,22,38,.08)" }}>{" STRATEGY → IDENTITY"}<br />
                        <span style={{ color: "#0A1626" }}>{"Direction first. Expression second."}</span>
                    </div>
                </div>
            </div>
        </section>
        <section style={{ background: "#fff", borderBottom: "1px solid #E4E1D9" }}>
            <div style={{ maxWidth: "1320px", margin: "0 auto", width: "100%", padding: "clamp(64px,8vw,104px) clamp(18px,4vw,32px)" }}>
                <div style={{ font: "500 12.5px 'IBM Plex Mono'", letterSpacing: ".08em", color: "#0D5BD7" }}>{"01 — OUR APPROACH"}</div>
                <h2 style={{ font: "800 clamp(32px,3.6vw,52px)/1.05 'Outfit'", letterSpacing: "-.035em", margin: "14px 0 0", maxWidth: "820px", textWrap: "balance", color: "inherit" }}>{" Four moves from insight to a strategy your teams can use."}</h2>
                <div style={{ display: "grid", marginTop: "44px", borderTop: "2px solid #0A1626" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,320px),1fr))", gap: "12px 48px", padding: "30px 0", borderBottom: "1px solid #E4E1D9", alignItems: "baseline" }}>
                        <div style={{ display: "flex", gap: "20px", alignItems: "baseline" }}>
                            <span style={{ font: "800 clamp(40px,4vw,56px)/1 'Outfit'", color: "#0D5BD7", letterSpacing: "-.04em" }}>{"01"}</span>
                            <h3 style={{ font: "700 clamp(22px,2.2vw,28px)/1.2 'Outfit'", letterSpacing: "-.02em", margin: 0 }}>{"Understand the business and market"}</h3>
                        </div>
                        <p style={{ fontSize: "16.5px", lineHeight: 1.6, color: "#4A5565", margin: 0, maxWidth: "620px" }}>{"We review the business model, audience, category, competitors and current brand perception using available research, stakeholder input and existing materials."}</p>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,320px),1fr))", gap: "12px 48px", padding: "30px 0", borderBottom: "1px solid #E4E1D9", alignItems: "baseline" }}>
                        <div style={{ display: "flex", gap: "20px", alignItems: "baseline" }}>
                            <span style={{ font: "800 clamp(40px,4vw,56px)/1 'Outfit'", color: "#FF5A4D", letterSpacing: "-.04em" }}>{"02"}</span>
                            <h3 style={{ font: "700 clamp(22px,2.2vw,28px)/1.2 'Outfit'", letterSpacing: "-.02em", margin: 0 }}>{"Define a position worth owning"}</h3>
                        </div>
                        <p style={{ fontSize: "16.5px", lineHeight: 1.6, color: "#4A5565", margin: 0, maxWidth: "620px" }}>{"We clarify the audience, category, value proposition, points of difference, reasons to believe and the role the brand should play in customers’ lives."}</p>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,320px),1fr))", gap: "12px 48px", padding: "30px 0", borderBottom: "1px solid #E4E1D9", alignItems: "baseline" }}>
                        <div style={{ display: "flex", gap: "20px", alignItems: "baseline" }}>
                            <span style={{ font: "800 clamp(40px,4vw,56px)/1 'Outfit'", color: "#FFC400", letterSpacing: "-.04em" }}>{"03"}</span>
                            <h3 style={{ font: "700 clamp(22px,2.2vw,28px)/1.2 'Outfit'", letterSpacing: "-.02em", margin: 0 }}>{"Build a message people can repeat"}</h3>
                        </div>
                        <p style={{ fontSize: "16.5px", lineHeight: 1.6, color: "#4A5565", margin: 0, maxWidth: "620px" }}>{"The strategy can become a positioning statement, brand promise, messaging hierarchy, elevator pitch, tone-of-voice principles and communication priorities."}</p>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,320px),1fr))", gap: "12px 48px", padding: "30px 0", borderBottom: "1px solid #E4E1D9", alignItems: "baseline" }}>
                        <div style={{ display: "flex", gap: "20px", alignItems: "baseline" }}>
                            <span style={{ font: "800 clamp(40px,4vw,56px)/1 'Outfit'", color: "#00BFA6", letterSpacing: "-.04em" }}>{"04"}</span>
                            <h3 style={{ font: "700 clamp(22px,2.2vw,28px)/1.2 'Outfit'", letterSpacing: "-.02em", margin: 0 }}>{"Make strategy actionable"}</h3>
                        </div>
                        <p style={{ fontSize: "16.5px", lineHeight: 1.6, color: "#4A5565", margin: 0, maxWidth: "620px" }}>{"A useful strategy guides decisions across identity, campaigns, content, customer experience and future growth. We turn the direction into practical next steps."}</p>
                    </div>
                </div>
            </div>
        </section>
        <section style={{ background: "#0A1626", color: "#fff" }}>
            <div style={{ maxWidth: "1320px", margin: "0 auto", width: "100%", padding: "clamp(64px,8vw,104px) clamp(18px,4vw,32px)", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,420px),1fr))", gap: "48px 72px" }}>
                <div>
                    <div style={{ font: "500 12.5px 'IBM Plex Mono'", letterSpacing: ".08em", color: "#00BFA6" }}>{"02 — WHAT A STRATEGY CAN INCLUDE"}</div>
                    <h2 style={{ font: "800 clamp(32px,3.6vw,52px)/1.05 'Outfit'", letterSpacing: "-.035em", margin: "14px 0 0", maxWidth: "560px", textWrap: "balance", color: "#fff" }}>{" A foundation, not a slide deck that sits in a drawer."}</h2>
                    <p style={{ fontSize: "17px", lineHeight: 1.6, color: "rgba(255,255,255,.72)", margin: "22px 0 28px", maxWidth: "520px" }}>{" Depending on the engagement, the work can include audience and competitor review, positioning, value proposition, brand promise, messaging and tone-of-voice direction."}</p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                        <span style={{ padding: "10px 15px", border: "1px solid rgba(255,255,255,.2)", borderRadius: "999px", font: "500 14.5px 'Outfit'" }}>{"Audience & competitor review"}</span>
                        <span style={{ padding: "10px 15px", border: "1px solid rgba(255,255,255,.2)", borderRadius: "999px", font: "500 14.5px 'Outfit'" }}>{"Positioning statement"}</span>
                        <span style={{ padding: "10px 15px", border: "1px solid rgba(255,255,255,.2)", borderRadius: "999px", font: "500 14.5px 'Outfit'" }}>{"Value proposition"}</span>
                        <span style={{ padding: "10px 15px", border: "1px solid rgba(255,255,255,.2)", borderRadius: "999px", font: "500 14.5px 'Outfit'" }}>{"Brand promise"}</span>
                        <span style={{ padding: "10px 15px", border: "1px solid rgba(255,255,255,.2)", borderRadius: "999px", font: "500 14.5px 'Outfit'" }}>{"Messaging hierarchy"}</span>
                        <span style={{ padding: "10px 15px", border: "1px solid rgba(255,255,255,.2)", borderRadius: "999px", font: "500 14.5px 'Outfit'" }}>{"Elevator pitch"}</span>
                        <span style={{ padding: "10px 15px", border: "1px solid rgba(255,255,255,.2)", borderRadius: "999px", font: "500 14.5px 'Outfit'" }}>{"Tone-of-voice principles"}</span>
                        <span style={{ padding: "10px 15px", border: "1px solid rgba(255,255,255,.2)", borderRadius: "999px", font: "500 14.5px 'Outfit'" }}>{"Communication priorities"}</span>
                    </div>
                </div>
                <div style={{ background: "#13233A", border: "1px solid rgba(255,255,255,.1)", borderRadius: "16px", padding: "clamp(24px,4vw,36px)" }}>
                    <div style={{ font: "500 12px 'IBM Plex Mono'", letterSpacing: ".08em", color: "#FFC400" }}>{"WHEN TO INVEST IN STRATEGY "}</div>
                    <div style={{ display: "grid", marginTop: "16px" }}>
                        <div style={{ display: "flex", gap: "14px", alignItems: "center", padding: "15px 0", borderBottom: "1px solid rgba(255,255,255,.1)", fontSize: "16.5px" }}>
                            <span style={{ width: "8px", height: "8px", borderRadius: "2px", background: "#FFC400", transform: "rotate(45deg)", flex: "0 0 auto" }}>
                            </span>{"Launching a new business or brand"}</div>
                            <div style={{ display: "flex", gap: "14px", alignItems: "center", padding: "15px 0", borderBottom: "1px solid rgba(255,255,255,.1)", fontSize: "16.5px" }}>
                                <span style={{ width: "8px", height: "8px", borderRadius: "2px", background: "#FFC400", transform: "rotate(45deg)", flex: "0 0 auto" }}>
                                </span>{"Entering a new market"}</div>
                                <div style={{ display: "flex", gap: "14px", alignItems: "center", padding: "15px 0", borderBottom: "1px solid rgba(255,255,255,.1)", fontSize: "16.5px" }}>
                                    <span style={{ width: "8px", height: "8px", borderRadius: "2px", background: "#FFC400", transform: "rotate(45deg)", flex: "0 0 auto" }}>
                                    </span>{"Repositioning an established brand"}</div>
                                    <div style={{ display: "flex", gap: "14px", alignItems: "center", padding: "15px 0", borderBottom: "1px solid rgba(255,255,255,.1)", fontSize: "16.5px" }}>
                                        <span style={{ width: "8px", height: "8px", borderRadius: "2px", background: "#FFC400", transform: "rotate(45deg)", flex: "0 0 auto" }}>
                                        </span>{"Merging brands"}</div>
                                        <div style={{ display: "flex", gap: "14px", alignItems: "center", padding: "15px 0", borderBottom: "1px solid rgba(255,255,255,.1)", fontSize: "16.5px" }}>
                                            <span style={{ width: "8px", height: "8px", borderRadius: "2px", background: "#FFC400", transform: "rotate(45deg)", flex: "0 0 auto" }}>
                                            </span>{"Expanding a portfolio"}</div>
                                            <div style={{ display: "flex", gap: "14px", alignItems: "center", padding: "15px 0", borderBottom: "1px solid rgba(255,255,255,.1)", fontSize: "16.5px" }}>
                                                <span style={{ width: "8px", height: "8px", borderRadius: "2px", background: "#FFC400", transform: "rotate(45deg)", flex: "0 0 auto" }}>
                                                </span>{"Struggling to communicate a clear difference"}</div>
                                            </div>
                                        </div>
                                    </div>
                                </section>
                                <section style={{ maxWidth: "1320px", margin: "0 auto", width: "100%", padding: "clamp(64px,8vw,104px) clamp(18px,4vw,32px) 0" }}>
                                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,340px),1fr))", gap: "20px" }}>
                                        <div style={{ background: "#fff", border: "1px solid #E1DDD3", borderRadius: "16px", padding: "32px", display: "flex", flexDirection: "column", gap: "14px" }}>
                                            <span style={{ font: "500 12px 'IBM Plex Mono'", color: "#0D5BD7", letterSpacing: ".08em" }}>{"BRAND STRATEGY"}</span>
                                            <h3 style={{ font: "700 28px/1.15 'Outfit'", letterSpacing: "-.02em", margin: 0 }}>{"Defines the brand’s direction and meaning."}</h3>
                                            <p style={{ fontSize: "16px", lineHeight: 1.6, color: "#4A5565", margin: 0 }}>{"Who you serve, what you offer that others don’t, and the story everyone in the business can tell."}</p>
                                        </div>
                                        <div style={{ background: "#FFC400", borderRadius: "16px", padding: "32px", display: "flex", flexDirection: "column", gap: "14px", color: "#0B1220" }}>
                                            <span style={{ font: "500 12px 'IBM Plex Mono'", letterSpacing: ".08em" }}>{"BRAND IDENTITY"}</span>
                                            <h3 style={{ font: "700 28px/1.15 'Outfit'", letterSpacing: "-.02em", margin: 0 }}>{"Expresses that direction through visual and verbal systems."}</h3>
                                            <Link style={{ fontWeight: 600, color: "#0B1220", borderBottom: "1.5px solid #0B1220", alignSelf: "flex-start", paddingBottom: "2px" }} href={"/creative/services/brand-identity"}>{"Explore Brand Identity →"}</Link>
                                        </div>
                                    </div>
                                </section>
            <SelectedWork pillar={service.hero.eyebrow.split(" · ")[0]} />
            <Questions {...service.questions} />
            <Related items={service.related} />
            <TalkToOurTeam {...service.cta} />
        </main>
    );
}
