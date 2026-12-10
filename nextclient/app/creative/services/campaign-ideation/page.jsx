import Link from "next/link";
import TopBreadcrumbs from "@/components/common/service-inner/TopBreadcrumbs";
import SelectedWork from "@/components/common/service-inner/SelectedWork";
import Questions from "@/components/common/service-inner/Questions";
import Related from "@/components/common/service-inner/Related";
import TalkToOurTeam from "@/components/common/service-inner/TalkToOurTeam";
export const metadata = { "title": "Campaign Ideation & Creative Strategy | Mind Frame Global", "description": "Develop campaign platforms that connect audience insight, a compelling idea and coordinated execution across channels." };
const service = {
  hero: {
    name: "Campaign Ideation",
    eyebrow: "BRANDING · CAMPAIGN IDEATION",
    title: "One strong idea. Many meaningful ways to bring it to ",
    highlight: "life.",
    dark: false,
    large: false
  },
  questions: {
    heading: "Campaign Ideation, answered.",
    number: "03",
    items: [
      {
        question: "What is a campaign platform?",
        answer: "It is the central creative idea and message system that connects the different executions within a campaign."
      },
      {
        question: "Do you create integrated campaigns?",
        answer: "Yes. Campaign concepts can be developed for coordinated use across digital, social, video, print, outdoor and other agreed channels."
      },
      {
        question: "Can you execute the campaign after ideation?",
        answer: "Creative production, media activation and ongoing optimisation can be scoped as connected phases."
      }
    ]
  },
  related: [
    {
      category: "PERFORMANCE",
      title: "Search Engine Marketing",
      href: "/creative/services/search-engine-marketing"
    },
    {
      category: "PERFORMANCE",
      title: "Search Engine Optimization",
      href: "/creative/services/search-engine-optimization"
    },
    {
      category: "PERFORMANCE",
      title: "Social Media Advertising",
      href: "/creative/services/social-media-advertising"
    }
  ],
  cta: {
    heading: "Have a launch, audience challenge or business goal? Let's find the campaign idea.",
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
                        <p style={{ fontSize: "19px", lineHeight: 1.6, color: "#4A5565", maxWidth: "580px", margin: "24px 0 0", textWrap: "pretty" }}>{"A campaign needs more than a collection of assets. It needs a central idea that gives the audience a reason to pay attention and gives every channel a consistent role. Mind Frame develops campaign concepts grounded in the brief, audience, brand and desired action."}</p>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "36px" }}>
                            <Link style={{ padding: "17px 24px", background: "#FFC400", color: "#0B1220", borderRadius: "6px", fontWeight: 600, fontSize: "16px", boxShadow: "0 8px 24px rgba(255,196,0,.3)" }} href={"/creative/contact"}>{"Talk to our team →"}</Link>
                            <Link style={{ padding: "17px 22px", border: "1.5px solid #C9C4B8", color: "#0A1626", borderRadius: "6px", fontWeight: 600, fontSize: "16px" }} href={"/creative/work"}>{"See the work"}</Link>
                        </div>
                    </div>
                    <div style={{ position: "relative", height: "420px", maxWidth: "520px", width: "100%", justifySelf: "center" }}>
                        <div style={{ position: "absolute", left: "0%", top: "0%", width: "66%", height: "38%", borderRadius: "18px", background: "#0A1626", color: "#fff", padding: "18px 20px", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "8px", boxShadow: "0 24px 50px rgba(10,22,38,.18)" }}>
                            <span style={{ font: "700 17px/1.25 'Outfit'", display: "block", paddingRight: "8px", fontFamily: "'Outfit'" }}>{"Start with the brief and the audience"}</span>
                            <span style={{ font: "500 11px 'IBM Plex Mono'", letterSpacing: ".08em", opacity: 0.75 }}>{"01"}</span>
                        </div>
                        <div style={{ position: "absolute", left: "9%", top: "17%", width: "66%", height: "38%", borderRadius: "18px", background: "#0D5BD7", color: "#fff", padding: "18px 20px", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "8px", boxShadow: "0 24px 50px rgba(10,22,38,.18)" }}>
                            <span style={{ font: "700 17px/1.25 'Outfit'", display: "block", paddingRight: "8px", fontFamily: "'Outfit'" }}>{"Find the organising idea"}</span>
                            <span style={{ font: "500 11px 'IBM Plex Mono'", letterSpacing: ".08em", opacity: 0.75 }}>{"02"}</span>
                        </div>
                        <div style={{ position: "absolute", left: "18%", top: "34%", width: "66%", height: "38%", borderRadius: "18px", background: "#FF5A4D", color: "#fff", padding: "18px 20px", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "8px", boxShadow: "0 24px 50px rgba(10,22,38,.18)" }}>
                            <span style={{ font: "700 17px/1.25 'Outfit'", display: "block", paddingRight: "8px", fontFamily: "'Outfit'" }}>{"Plan the campaign system"}</span>
                            <span style={{ font: "500 11px 'IBM Plex Mono'", letterSpacing: ".08em", opacity: 0.75 }}>{"03"}</span>
                        </div>
                        <div style={{ position: "absolute", left: "27%", top: "51%", width: "66%", height: "38%", borderRadius: "18px", background: "#FFC400", color: "#0B1220", padding: "18px 20px", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "8px", boxShadow: "0 24px 50px rgba(10,22,38,.18)" }}>
                            <span style={{ font: "700 17px/1.25 'Outfit'", display: "block", paddingRight: "8px", fontFamily: "'Outfit'" }}>{"Move from idea to execution"}</span>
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
                                <h3 style={{ font: "700 clamp(21px,2.1vw,27px)/1.2 'Outfit'", letterSpacing: "-.02em", margin: 0 }}>{"Start with the brief and the audience"}</h3>
                            </div>
                            <div style={{ fontSize: "16.5px", lineHeight: 1.6, color: "#4A5565", maxWidth: "640px" }}>{"We clarify the business objective, audience, insight, message, timing, channel mix and practical constraints."}</div>
                        </div>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,320px),1fr))", gap: "12px 48px", padding: "30px 0", borderBottom: "1px solid #E4E1D9", alignItems: "baseline" }}>
                            <div style={{ display: "flex", gap: "20px", alignItems: "baseline" }}>
                                <span style={{ font: "800 clamp(38px,4vw,54px)/1 'Outfit'", color: "#FF5A4D", letterSpacing: "-.04em" }}>{"02"}</span>
                                <h3 style={{ font: "700 clamp(21px,2.1vw,27px)/1.2 'Outfit'", letterSpacing: "-.02em", margin: 0 }}>{"Find the organising idea"}</h3>
                            </div>
                            <div style={{ fontSize: "16.5px", lineHeight: 1.6, color: "#4A5565", maxWidth: "640px" }}>{"Creative exploration turns the insight into a campaign platform, central message, visual direction and tone that can travel across formats."}</div>
                        </div>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,320px),1fr))", gap: "12px 48px", padding: "30px 0", borderBottom: "1px solid #E4E1D9", alignItems: "baseline" }}>
                            <div style={{ display: "flex", gap: "20px", alignItems: "baseline" }}>
                                <span style={{ font: "800 clamp(38px,4vw,54px)/1 'Outfit'", color: "#E0A800", letterSpacing: "-.04em" }}>{"03"}</span>
                                <h3 style={{ font: "700 clamp(21px,2.1vw,27px)/1.2 'Outfit'", letterSpacing: "-.02em", margin: 0 }}>{"Plan the campaign system"}</h3>
                            </div>
                            <div style={{ fontSize: "16.5px", lineHeight: 1.6, color: "#4A5565", maxWidth: "640px" }}>{"We map how the idea can work across digital advertising, social, video, print, outdoor, email, landing pages and other relevant touchpoints."}</div>
                        </div>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,320px),1fr))", gap: "12px 48px", padding: "30px 0", borderBottom: "1px solid #E4E1D9", alignItems: "baseline" }}>
                            <div style={{ display: "flex", gap: "20px", alignItems: "baseline" }}>
                                <span style={{ font: "800 clamp(38px,4vw,54px)/1 'Outfit'", color: "#00BFA6", letterSpacing: "-.04em" }}>{"04"}</span>
                                <h3 style={{ font: "700 clamp(21px,2.1vw,27px)/1.2 'Outfit'", letterSpacing: "-.02em", margin: 0 }}>{"Move from idea to execution"}</h3>
                            </div>
                            <div style={{ fontSize: "16.5px", lineHeight: 1.6, color: "#4A5565", maxWidth: "640px" }}>{"The final concept can be supported by key visuals, sample executions, messaging, rollout recommendations and a production or activation plan."}</div>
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
