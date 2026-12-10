import Link from "next/link";
import TopBreadcrumbs from "@/components/common/service-inner/TopBreadcrumbs";
import SelectedWork from "@/components/common/service-inner/SelectedWork";
import Questions from "@/components/common/service-inner/Questions";
import Related from "@/components/common/service-inner/Related";
import TalkToOurTeam from "@/components/common/service-inner/TalkToOurTeam";
export const metadata = { "title": "Brand Guidelines & Brand Standards | Mind Frame Global", "description": "Give your teams a practical brand rulebook. Mind Frame Global develops usable brand guidelines for consistent visual and verbal communication." };
const service = {
  hero: {
    name: "Brand Guidelines",
    eyebrow: "BRANDING · BRAND GUIDELINES",
    title: "Consistency is designed—not left to ",
    highlight: "chance.",
    dark: true,
    large: false
  },
  questions: {
    heading: "Brand Guidelines, answered.",
    number: "03",
    items: [
      {
        question: "What should brand guidelines include?",
        answer: "At minimum, they commonly document logo use, colours, typography, imagery and tone of voice. More comprehensive guides include templates and application examples."
      },
      {
        question: "Can you create guidelines for an existing logo?",
        answer: "Yes. We can document an existing identity system and identify areas where rules or assets need clarification."
      },
      {
        question: "Can guidelines include templates?",
        answer: "Yes. Presentation, social, document and other templates can be included when defined in the project scope."
      }
    ]
  },
  related: [
    {
      category: "BRANDING",
      title: "Brand Architecture",
      href: "/creative/services/brand-architecture"
    },
    {
      category: "BRANDING",
      title: "Campaign Ideation",
      href: "/creative/services/campaign-ideation"
    },
    {
      category: "PERFORMANCE",
      title: "Search Engine Marketing",
      href: "/creative/services/search-engine-marketing"
    }
  ],
  cta: {
    heading: "Need your brand applied consistently across teams and channels? Let's organise the system.",
    label: "Talk to our team →"
  }
};
export default function Page() {
    return (
        <main>
            <section style={{ background: "#0A1626", color: "#fff", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.045) 1px,transparent 1px)", backgroundSize: "56px 56px", maskImage: "radial-gradient(ellipse at 75% 40%,#000 15%,transparent 70%)", WebkitMaskImage: "radial-gradient(ellipse at 75% 40%,#000 15%,transparent 70%)" }}>
                </div>
                <div style={{ position: "relative", maxWidth: "1320px", margin: "0 auto", width: "100%", padding: "clamp(40px,6vw,64px) clamp(18px,4vw,32px) clamp(64px,8vw,96px)", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,480px),1fr))", gap: "56px", alignItems: "center" }}>
                    <div>
                        <TopBreadcrumbs {...service.hero}/>
                        <p style={{ fontSize: "19px", lineHeight: 1.6, color: "rgba(255,255,255,.75)", maxWidth: "580px", margin: "24px 0 0", textWrap: "pretty" }}>{" Brand guidelines turn an identity into a system people can use. They help employees, agencies, vendors and partners apply the brand consistently without relying on guesswork. Mind Frame creates practical guidance that explains the rules, shows them in context and supports day-to-day brand use."}</p>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "36px" }}>
                            <Link style={{ padding: "17px 24px", background: "#FFC400", color: "#0B1220", borderRadius: "6px", fontWeight: 600, fontSize: "16px", boxShadow: "0 8px 24px rgba(255,196,0,.3)" }} href={"/creative/contact"}>{"Talk to our team →"}</Link>
                            <Link style={{ padding: "17px 22px", border: "1.5px solid rgba(255,255,255,.25)", color: "#fff", borderRadius: "6px", fontWeight: 600, fontSize: "16px" }} href={"/creative/work"}>{"See the work"}</Link>
                        </div>
                    </div>
                    <div style={{ position: "relative", overflow: "hidden", aspectRatio: "4/5", maxHeight: "560px", width: "100%", borderRadius: "18px", background: "#13233A", border: "1px solid rgba(255,255,255,.1)" }}>
                        <img style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block" }} src={"/assets/creative-services/consistency-designed.jfif"} alt={"Brand colour swatches and design materials representing brand guidelines"} loading={"lazy"}/>
                    </div>
                </div>
            </section>
            <section style={{ maxWidth: "1320px", margin: "0 auto", width: "100%", padding: "clamp(64px,8vw,104px) clamp(18px,4vw,32px) 0" }}>
                <div style={{ font: "500 12.5px 'IBM Plex Mono'", letterSpacing: ".08em", color: "#0D5BD7" }}>{"01 — WHAT WE DO"}</div>
                <h2 style={{ font: "800 clamp(32px,3.6vw,52px)/1.05 'Outfit'", letterSpacing: "-.035em", margin: "14px 0 0", maxWidth: "820px", textWrap: "balance", color: "inherit" }}>{" How the work comes together."}</h2>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,300px),1fr))", gap: "18px", marginTop: "40px" }}>
                    <div style={{ background: "#fff", border: "1px solid #E1DDD3", borderRadius: "16px", padding: "28px", display: "flex", flexDirection: "column", gap: "12px", boxShadow: "inset 0 4px 0 #0D5BD7" }}>
                        <span style={{ font: "500 12px 'IBM Plex Mono'", color: "#5B6675" }}>{"01"}</span>
                        <h3 style={{ font: "700 22px/1.2 'Outfit'", letterSpacing: "-.015em", margin: 0 }}>{"Document the brand system"}</h3>
                        <p style={{ fontSize: "16px", lineHeight: 1.6, color: "#4A5565", margin: 0 }}>{"Guidelines can cover logo versions, clear space, minimum sizes, colour values, typography, imagery, graphic elements, layout and tone of voice."}</p>
                    </div>
                    <div style={{ background: "#fff", border: "1px solid #E1DDD3", borderRadius: "16px", padding: "28px", display: "flex", flexDirection: "column", gap: "12px", boxShadow: "inset 0 4px 0 #FF5A4D" }}>
                        <span style={{ font: "500 12px 'IBM Plex Mono'", color: "#5B6675" }}>{"02"}</span>
                        <h3 style={{ font: "700 22px/1.2 'Outfit'", letterSpacing: "-.015em", margin: 0 }}>{"Show the rules in context"}</h3>
                        <p style={{ fontSize: "16px", lineHeight: 1.6, color: "#4A5565", margin: 0 }}>{"Examples help teams understand how the identity works across presentations, social media, digital experiences, stationery, advertising and other relevant applications."}</p>
                    </div>
                    <div style={{ background: "#fff", border: "1px solid #E1DDD3", borderRadius: "16px", padding: "28px", display: "flex", flexDirection: "column", gap: "12px", boxShadow: "inset 0 4px 0 #FFC400" }}>
                        <span style={{ font: "500 12px 'IBM Plex Mono'", color: "#5B6675" }}>{"03"}</span>
                        <h3 style={{ font: "700 22px/1.2 'Outfit'", letterSpacing: "-.015em", margin: 0 }}>{"Make the guidelines usable"}</h3>
                        <p style={{ fontSize: "16px", lineHeight: 1.6, color: "#4A5565", margin: 0 }}>{"We structure the document around the people who need it. Clear examples, do-and-don't guidance and organised assets make the system easier to adopt. "}</p>
                    </div>
                    <div style={{ background: "#fff", border: "1px solid #E1DDD3", borderRadius: "16px", padding: "28px", display: "flex", flexDirection: "column", gap: "12px", boxShadow: "inset 0 4px 0 #00BFA6" }}>
                        <span style={{ font: "500 12px 'IBM Plex Mono'", color: "#5B6675" }}>{"04"}</span>
                        <h3 style={{ font: "700 22px/1.2 'Outfit'", letterSpacing: "-.015em", margin: 0 }}>{"Support consistent growth"}</h3>
                        <p style={{ fontSize: "16px", lineHeight: 1.6, color: "#4A5565", margin: 0 }}>{"As the business expands into new channels, markets or product lines, a clear brand system helps protect recognition while allowing controlled flexibility."}</p>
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
