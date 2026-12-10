import Link from "next/link";
import TopBreadcrumbs from "@/components/common/service-inner/TopBreadcrumbs";
import SelectedWork from "@/components/common/service-inner/SelectedWork";
import Questions from "@/components/common/service-inner/Questions";
import Related from "@/components/common/service-inner/Related";
import TalkToOurTeam from "@/components/common/service-inner/TalkToOurTeam";
export const metadata = { "title": "Brand Architecture Consulting | Organise Your Brand Portfolio", "description": "Create clarity across parent brands, sub-brands and product portfolios with Mind Frame Global's brand architecture services." };
const service = {
  hero: {
    name: "Brand Architecture",
    eyebrow: "BRANDING · BRAND ARCHITECTURE",
    title: "Bring structure to every brand under your ",
    highlight: "roof.",
    dark: false,
    large: false
  },
  questions: {
    heading: "Brand Architecture, answered.",
    number: "03",
    items: [
      {
        question: "When does a business need brand architecture?",
        answer: "It is useful when a company has multiple products, divisions, acquisitions, sub-brands or overlapping identities that create confusion."
      },
      {
        question: "What are common brand architecture models?",
        answer: "Common models include a branded house, house of brands, endorsed brands and hybrid structures. The best model depends on the business and its audiences."
      },
      {
        question: "Can brand architecture support a rebrand?",
        answer: "Yes. It can establish the portfolio structure before individual identities and communications are updated."
      }
    ]
  },
  related: [
    {
      category: "BRANDING",
      title: "Campaign Ideation",
      href: "/creative/services/campaign-ideation"
    },
    {
      category: "PERFORMANCE",
      title: "Search Engine Marketing",
      href: "/creative/services/search-engine-marketing"
    },
    {
      category: "PERFORMANCE",
      title: "Search Engine Optimization",
      href: "/creative/services/search-engine-optimization"
    }
  ],
  cta: {
    heading: "Growing a portfolio or managing multiple brands? Let's create a clearer structure.",
    label: "Talk to our team →"
  }
};
export default function Page() {
    return (
        <main>
            <section style={{ maxWidth: "1320px", margin: "0 auto", width: "100%", padding: "clamp(40px,6vw,64px) clamp(18px,4vw,32px) 0" }}>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,480px),1fr))", gap: "24px 56px", alignItems: "end" }}>
                    <div>
                        <TopBreadcrumbs {...service.hero}/>
                    </div>
                    <div>
                        <p style={{ fontSize: "18px", lineHeight: 1.6, color: "#4A5565", margin: 0, maxWidth: "560px" }}>{"As organisations grow, their brand portfolios can become difficult for customers and teams to navigate. New products, acquisitions, sub-brands and legacy identities can create overlap or confusion. Brand architecture defines how the pieces relate, what each brand is responsible for and how the portfolio should be presented."}</p>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "28px" }}>
                            <Link style={{ padding: "17px 24px", background: "#FFC400", color: "#0B1220", borderRadius: "6px", fontWeight: 600, fontSize: "16px", boxShadow: "0 8px 24px rgba(255,196,0,.3)" }} href={"/creative/contact"}>{"Talk to our team →"}</Link>
                            <Link style={{ padding: "17px 22px", border: "1.5px solid #C9C4B8", color: "#0A1626", borderRadius: "6px", fontWeight: 600, fontSize: "16px" }} href={"/creative/work"}>{"See the work"}</Link>
                        </div>
                    </div>
                </div>
                <div style={{ position: "relative", overflow: "hidden", aspectRatio: "21/9", marginTop: "clamp(36px,5vw,56px)", borderRadius: "18px", background: "#E8E5DD", border: "1px solid #DDD9CF" }}>
                    <img style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block" }} src={"/assets/creative-services/bring-structure.jfif"} alt={"Team planning a brand portfolio structure with sticky notes"} loading={"eager"}/>
                </div>
            </section>
            <section style={{ maxWidth: "1320px", margin: "0 auto", width: "100%", padding: "clamp(48px,6vw,80px) clamp(18px,4vw,32px) 0", display: "grid", gap: "clamp(40px,5vw,64px)" }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "28px 56px", alignItems: "center", flexDirection: "row" }}>
                    <div style={{ flex: "1 1 380px", minWidth: 0 }}>
                        <div style={{ font: "500 12.5px 'IBM Plex Mono'", letterSpacing: ".08em", color: "#0D5BD7" }}>{"01"}</div>
                        <h2 style={{ font: "800 clamp(28px,3vw,42px)/1.1 'Outfit'", letterSpacing: "-.03em", margin: "12px 0 16px" }}>{"Map the current portfolio"}</h2>
                        <p style={{ fontSize: "17px", lineHeight: 1.65, color: "#4A5565", margin: 0, maxWidth: "560px" }}>{"We review existing brands, products, audiences, market roles and the relationships between them."}</p>
                    </div>
                    <div style={{ position: "relative", overflow: "hidden", flex: "1 1 380px", aspectRatio: "4/3", borderRadius: "14px", background: "#E8E5DD", border: "1px solid #DDD9CF" }}>
                        <img style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block" }} src={"/assets/creative-services/choose-structure.jfif"} alt={"Reviewing charts and data to map a brand portfolio"} loading={"lazy"}/>
                    </div>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "28px 56px", alignItems: "center", flexDirection: "row-reverse" }}>
                    <div style={{ flex: "1 1 380px", minWidth: 0 }}>
                        <div style={{ font: "500 12.5px 'IBM Plex Mono'", letterSpacing: ".08em", color: "#FF5A4D" }}>{"02"}</div>
                        <h2 style={{ font: "800 clamp(28px,3vw,42px)/1.1 'Outfit'", letterSpacing: "-.03em", margin: "12px 0 16px" }}>{"Choose a structure that fits"}</h2>
                        <p style={{ fontSize: "17px", lineHeight: 1.65, color: "#4A5565", margin: 0, maxWidth: "560px" }}>{"The strategic direction may involve a masterbrand, endorsed brands, a house of brands or a hybrid model. The right approach depends on recognition, audience expectations, business strategy and operational realities."}</p>
                    </div>
                    <div style={{ position: "relative", overflow: "hidden", flex: "1 1 380px", aspectRatio: "4/3", borderRadius: "14px", background: "#E8E5DD", border: "1px solid #DDD9CF" }}>
                        <img style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block" }} src={"/assets/creative-services/clarify-naming.jfif"} alt={"Planning wall with notes arranging brand structure options"} loading={"lazy"}/>
                    </div>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "28px 56px", alignItems: "center", flexDirection: "row" }}>
                    <div style={{ flex: "1 1 380px", minWidth: 0 }}>
                        <div style={{ font: "500 12.5px 'IBM Plex Mono'", letterSpacing: ".08em", color: "#B88A00" }}>{"03"}</div>
                        <h2 style={{ font: "800 clamp(28px,3vw,42px)/1.1 'Outfit'", letterSpacing: "-.03em", margin: "12px 0 16px" }}>{"Clarify naming and hierarchy"}</h2>
                        <p style={{ fontSize: "17px", lineHeight: 1.65, color: "#4A5565", margin: 0, maxWidth: "560px" }}>{"We define how parent brands, divisions, product names and sub-brands should relate, helping customers understand the offer and teams make consistent decisions."}</p>
                    </div>
                    <div style={{ position: "relative", overflow: "hidden", flex: "1 1 380px", aspectRatio: "4/3", borderRadius: "14px", background: "#E8E5DD", border: "1px solid #DDD9CF" }}>
                        <img style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block" }} src={"/assets/creative-services/map-the-current.jfif"} alt={"Workshop defining brand naming and hierarchy"} loading={"lazy"}/>
                    </div>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "28px 56px", alignItems: "center", flexDirection: "row-reverse" }}>
                    <div style={{ flex: "1 1 380px", minWidth: 0 }}>
                        <div style={{ font: "500 12.5px 'IBM Plex Mono'", letterSpacing: ".08em", color: "#00BFA6" }}>{"04"}</div>
                        <h2 style={{ font: "800 clamp(28px,3vw,42px)/1.1 'Outfit'", letterSpacing: "-.03em", margin: "12px 0 16px" }}>{"Create a practical roadmap"}</h2>
                        <p style={{ fontSize: "17px", lineHeight: 1.65, color: "#4A5565", margin: 0, maxWidth: "560px" }}>{"The work can include architecture principles, naming recommendations, portfolio maps, transition priorities and guidance for future launches or acquisitions."}</p>
                    </div>
                    <div style={{ position: "relative", overflow: "hidden", flex: "1 1 380px", aspectRatio: "4/3", borderRadius: "14px", background: "#E8E5DD", border: "1px solid #DDD9CF" }}>
                        <img style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block" }} src={"/assets/creative-services/create-practical.jfif"} alt={"Presenting a brand roadmap to a team"} loading={"lazy"}/>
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
