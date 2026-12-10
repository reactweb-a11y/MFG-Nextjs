import Link from "next/link";
import TopBreadcrumbs from "@/components/common/service-inner/TopBreadcrumbs";
import SelectedWork from "@/components/common/service-inner/SelectedWork";
import Questions from "@/components/common/service-inner/Questions";
import Related from "@/components/common/service-inner/Related";
import TalkToOurTeam from "@/components/common/service-inner/TalkToOurTeam";
export const metadata = { "title": "Social Media Advertising Agency | Paid Social Campaigns", "description": "Plan paid social campaigns that combine audience strategy, creative testing and conversion measurement with Mind Frame Global." };
const service = {
  hero: {
    name: "Social Media Advertising",
    eyebrow: "PERFORMANCE · SOCIAL MEDIA ADVERTISING",
    title: "Turn attention into a next ",
    highlight: "step.",
    dark: false,
    large: false
  },
  questions: {
    heading: "Social Media Advertising, answered.",
    number: "03",
    items: [
      {
        question: "Which social platforms can you advertise on?",
        answer: "Platform selection depends on the audience, campaign objective, creative format and market. Common options include Meta, LinkedIn and TikTok."
      },
      {
        question: "Do you create the ads as well as manage media?",
        answer: "Creative development and campaign management can be combined or scoped separately."
      },
      {
        question: "How do you measure paid social performance?",
        answer: "Measurement can include reach, engagement, traffic, leads, purchases and downstream quality, depending on the campaign objective and tracking setup."
      }
    ]
  },
  related: [
    {
      category: "PERFORMANCE",
      title: "Email Marketing",
      href: "/creative/services/email-marketing"
    },
    {
      category: "PERFORMANCE",
      title: "Content Marketing",
      href: "/creative/services/content-marketing"
    },
    {
      category: "CREATIVE",
      title: "Logo Design",
      href: "/creative/services/logo-design"
    }
  ],
  cta: {
    heading: "Need a paid social programme built around a business outcome? Let's plan it.",
    label: "Talk to our team →"
  }
};
export default function Page() {
    return (
        <main>
            <section style={{ borderBottom: "1px solid #E4E1D9" }}>
                <div style={{ maxWidth: "1320px", margin: "0 auto", width: "100%", padding: "clamp(40px,6vw,64px) clamp(18px,4vw,32px) clamp(64px,8vw,96px)", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,480px),1fr))", gap: "56px", alignItems: "center" }}>
                    <div>
                        <TopBreadcrumbs {...service.hero}/>
                        <p style={{ fontSize: "19px", lineHeight: 1.6, color: "#4A5565", maxWidth: "580px", margin: "24px 0 0", textWrap: "pretty" }}>{" Social platforms can help brands reach new audiences, build consideration and generate action. Effective paid social depends on the relationship between audience, creative, offer, placement and landing experience. Mind Frame plans campaigns around the outcome the business needs and uses structured testing to learn what resonates."}</p>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "36px" }}>
                            <Link style={{ padding: "17px 24px", background: "#FFC400", color: "#0B1220", borderRadius: "6px", fontWeight: 600, fontSize: "16px", boxShadow: "0 8px 24px rgba(255,196,0,.3)" }} href={"/creative/contact"}>{"Talk to our team →"}</Link>
                            <Link style={{ padding: "17px 22px", border: "1.5px solid #C9C4B8", color: "#0A1626", borderRadius: "6px", fontWeight: 600, fontSize: "16px" }} href={"/creative/work"}>{"See the work"}</Link>
                        </div>
                    </div>
                    <div style={{ position: "relative", height: "420px", maxWidth: "520px", width: "100%", justifySelf: "center" }}>
                        <div style={{ position: "absolute", left: "0%", top: "0%", width: "66%", height: "38%", borderRadius: "18px", background: "#0A1626", color: "#fff", padding: "18px 20px", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "8px", boxShadow: "0 24px 50px rgba(10,22,38,.18)" }}>
                            <span style={{ font: "700 17px/1.25 'Outfit'", display: "block", paddingRight: "8px", fontFamily: "'Outfit'" }}>{"Define the audience and objective"}</span>
                            <span style={{ font: "500 11px 'IBM Plex Mono'", letterSpacing: ".08em", opacity: 0.75 }}>{"01"}</span>
                        </div>
                        <div style={{ position: "absolute", left: "9%", top: "17%", width: "66%", height: "38%", borderRadius: "18px", background: "#0D5BD7", color: "#fff", padding: "18px 20px", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "8px", boxShadow: "0 24px 50px rgba(10,22,38,.18)" }}>
                            <span style={{ font: "700 17px/1.25 'Outfit'", display: "block", paddingRight: "8px", fontFamily: "'Outfit'" }}>{"Build a creative testing plan"}</span>
                            <span style={{ font: "500 11px 'IBM Plex Mono'", letterSpacing: ".08em", opacity: 0.75 }}>{"02"}</span>
                        </div>
                        <div style={{ position: "absolute", left: "18%", top: "34%", width: "66%", height: "38%", borderRadius: "18px", background: "#FF5A4D", color: "#fff", padding: "18px 20px", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "8px", boxShadow: "0 24px 50px rgba(10,22,38,.18)" }}>
                            <span style={{ font: "700 17px/1.25 'Outfit'", display: "block", paddingRight: "8px", fontFamily: "'Outfit'" }}>{"Choose relevant platforms"}</span>
                            <span style={{ font: "500 11px 'IBM Plex Mono'", letterSpacing: ".08em", opacity: 0.75 }}>{"03"}</span>
                        </div>
                        <div style={{ position: "absolute", left: "27%", top: "51%", width: "66%", height: "38%", borderRadius: "18px", background: "#FFC400", color: "#0B1220", padding: "18px 20px", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "8px", boxShadow: "0 24px 50px rgba(10,22,38,.18)" }}>
                            <span style={{ font: "700 17px/1.25 'Outfit'", display: "block", paddingRight: "8px", fontFamily: "'Outfit'" }}>{"Optimise the full journey"}</span>
                            <span style={{ font: "500 11px 'IBM Plex Mono'", letterSpacing: ".08em", opacity: 0.75 }}>{"04"}</span>
                        </div>
                    </div>
                </div>
            </section>
            <section style={{ background: "#fff", borderBottom: "1px solid #E4E1D9" }}>
                <div style={{ maxWidth: "1320px", margin: "0 auto", width: "100%", padding: "clamp(64px,8vw,104px) clamp(18px,4vw,32px)" }}>
                    <div style={{ font: "500 12.5px 'IBM Plex Mono'", letterSpacing: ".08em", color: "#0D5BD7" }}>{"01 — HOW WE APPROACH IT"}</div>
                    <h2 style={{ font: "800 clamp(32px,3.6vw,52px)/1.05 'Outfit'", letterSpacing: "-.035em", margin: "14px 0 0", maxWidth: "820px", textWrap: "balance", color: "inherit" }}>{" From understanding to a result your teams can use."}</h2>
                    <div style={{ display: "grid", marginTop: "44px", borderTop: "2px solid #0A1626" }}>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,320px),1fr))", gap: "12px 48px", padding: "30px 0", borderBottom: "1px solid #E4E1D9", alignItems: "baseline" }}>
                            <div style={{ display: "flex", gap: "20px", alignItems: "baseline" }}>
                                <span style={{ font: "800 clamp(38px,4vw,54px)/1 'Outfit'", color: "#0D5BD7", letterSpacing: "-.04em" }}>{"01"}</span>
                                <h3 style={{ font: "700 clamp(21px,2.1vw,27px)/1.2 'Outfit'", letterSpacing: "-.02em", margin: 0 }}>{"Define the audience and objective"}</h3>
                            </div>
                            <div style={{ fontSize: "16.5px", lineHeight: 1.6, color: "#4A5565", maxWidth: "640px" }}>{"We clarify whether the campaign is designed for awareness, consideration, traffic, leads, sales or another measurable action. "}</div>
                        </div>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,320px),1fr))", gap: "12px 48px", padding: "30px 0", borderBottom: "1px solid #E4E1D9", alignItems: "baseline" }}>
                            <div style={{ display: "flex", gap: "20px", alignItems: "baseline" }}>
                                <span style={{ font: "800 clamp(38px,4vw,54px)/1 'Outfit'", color: "#FF5A4D", letterSpacing: "-.04em" }}>{"02"}</span>
                                <h3 style={{ font: "700 clamp(21px,2.1vw,27px)/1.2 'Outfit'", letterSpacing: "-.02em", margin: 0 }}>{"Build a creative testing plan"}</h3>
                            </div>
                            <div style={{ fontSize: "16.5px", lineHeight: 1.6, color: "#4A5565", maxWidth: "640px" }}>{"Different messages, formats and visual approaches can be tested to understand what attracts the right audience and communicates the offer effectively."}</div>
                        </div>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,320px),1fr))", gap: "12px 48px", padding: "30px 0", borderBottom: "1px solid #E4E1D9", alignItems: "baseline" }}>
                            <div style={{ display: "flex", gap: "20px", alignItems: "baseline" }}>
                                <span style={{ font: "800 clamp(38px,4vw,54px)/1 'Outfit'", color: "#E0A800", letterSpacing: "-.04em" }}>{"03"}</span>
                                <h3 style={{ font: "700 clamp(21px,2.1vw,27px)/1.2 'Outfit'", letterSpacing: "-.02em", margin: 0 }}>{"Choose relevant platforms"}</h3>
                            </div>
                            <div style={{ fontSize: "16.5px", lineHeight: 1.6, color: "#4A5565", maxWidth: "640px" }}>{"Depending on the audience and objective, campaigns may use Meta platforms, LinkedIn, TikTok or other suitable channels."}</div>
                        </div>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,320px),1fr))", gap: "12px 48px", padding: "30px 0", borderBottom: "1px solid #E4E1D9", alignItems: "baseline" }}>
                            <div style={{ display: "flex", gap: "20px", alignItems: "baseline" }}>
                                <span style={{ font: "800 clamp(38px,4vw,54px)/1 'Outfit'", color: "#00BFA6", letterSpacing: "-.04em" }}>{"04"}</span>
                                <h3 style={{ font: "700 clamp(21px,2.1vw,27px)/1.2 'Outfit'", letterSpacing: "-.02em", margin: 0 }}>{"Optimise the full journey"}</h3>
                            </div>
                            <div style={{ fontSize: "16.5px", lineHeight: 1.6, color: "#4A5565", maxWidth: "640px" }}>{"We review delivery, frequency, creative performance, conversion tracking and the quality of actions generated, then recommend changes based on evidence."}</div>
                        </div>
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
