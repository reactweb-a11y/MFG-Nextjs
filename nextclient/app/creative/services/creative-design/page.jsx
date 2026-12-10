import Link from "next/link";
import TopBreadcrumbs from "@/components/common/service-inner/TopBreadcrumbs";
import SelectedWork from "@/components/common/service-inner/SelectedWork";
import Questions from "@/components/common/service-inner/Questions";
import Related from "@/components/common/service-inner/Related";
import TalkToOurTeam from "@/components/common/service-inner/TalkToOurTeam";
export const metadata = { "title": "Creative Design Agency | Campaigns, Graphics & Brand Assets", "description": "Mind Frame Global creates campaign visuals, graphic design and marketing assets that translate brand strategy into clear, consistent communication." };
const service = {
  hero: {
    name: "Creative Design",
    eyebrow: "CREATIVE · CREATIVE DESIGN",
    title: "Make the idea visible. Make the message ",
    highlight: "matter.",
    dark: false,
    large: false
  },
  questions: {
    heading: "Creative Design, answered.",
    number: "03",
    items: [
      {
        question: "What types of creative design do you provide?",
        answer: "Depending on the brief, work can include campaign key visuals, social media graphics, brochures, presentations, packaging, digital ads and print collateral."
      },
      {
        question: "Can you work within existing brand guidelines?",
        answer: "Yes. We can apply an established identity system or help clarify guidelines when the current rules are incomplete."
      },
      {
        question: "Do you provide ongoing design support?",
        answer: "Ongoing creative support can be structured around agreed deliverables, timelines, review cycles and monthly priorities."
      }
    ]
  },
  related: [
    {
      category: "CREATIVE",
      title: "2D / 3D Animation",
      href: "/creative/services/2d-3d-animation"
    },
    {
      category: "CREATIVE",
      title: "Corporate Films & TVCs",
      href: "/creative/services/corporate-films-tvcs"
    },
    {
      category: "CREATIVE",
      title: "Print Advertising",
      href: "/creative/services/print-advertising"
    }
  ],
  cta: {
    heading: "Need creative that works across every customer touchpoint? Share your brief with Mind Frame.",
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
                        <p style={{ fontSize: "18px", lineHeight: 1.6, color: "#4A5565", margin: 0, maxWidth: "560px" }}>{"Creative design gives a brand's message a visual form. We create communication that is recognisable, relevant to its audience and consistent with the brand—whether it appears in a campaign, social feed, presentation, packaging or printed piece. Our process starts with the message and the audience, then builds a visual response around the objective."}</p>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "28px" }}>
                            <Link style={{ padding: "17px 24px", background: "#FFC400", color: "#0B1220", borderRadius: "6px", fontWeight: 600, fontSize: "16px", boxShadow: "0 8px 24px rgba(255,196,0,.3)" }} href={"/creative/contact"}>{"Talk to our team →"}</Link>
                            <Link style={{ padding: "17px 22px", border: "1.5px solid #C9C4B8", color: "#0A1626", borderRadius: "6px", fontWeight: 600, fontSize: "16px" }} href={"/creative/work"}>{"See the work"}</Link>
                        </div>
                    </div>
                </div>
                <div style={{ position: "relative", overflow: "hidden", aspectRatio: "21/9", marginTop: "clamp(36px,5vw,56px)", borderRadius: "18px", background: "#E8E5DD", border: "1px solid #DDD9CF" }}>
                    <img style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block" }} src={"/assets/creative-services/message-matter.png"} alt={"Designer working at a desk in a bright, plant-filled creative studio"}/>
                </div>
            </section>
            <section style={{ maxWidth: "1320px", margin: "0 auto", width: "100%", padding: "clamp(48px,6vw,80px) clamp(18px,4vw,32px) 0", display: "grid", gap: "clamp(40px,5vw,64px)" }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "28px 56px", alignItems: "center", flexDirection: "row" }}>
                    <div style={{ flex: "1 1 380px", minWidth: 0 }}>
                        <div style={{ font: "500 12.5px 'IBM Plex Mono'", letterSpacing: ".08em", color: "#0D5BD7" }}>{"01"}</div>
                        <h2 style={{ font: "800 clamp(28px,3vw,42px)/1.1 'Outfit'", letterSpacing: "-.03em", margin: "12px 0 16px" }}>{"Creative grounded in strategy"}</h2>
                        <p style={{ fontSize: "17px", lineHeight: 1.65, color: "#4A5565", margin: 0, maxWidth: "560px" }}>{"Before designing, we clarify what the communication needs to achieve, who it needs to reach and what the audience should understand or do."}</p>
                    </div>
                    <div style={{ position: "relative", overflow: "hidden", flex: "1 1 380px", aspectRatio: "4/3", borderRadius: "14px", background: "#E8E5DD", border: "1px solid #DDD9CF" }}>
                        <img style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block" }} src={"/assets/creative-services/one-idea.jfif"} alt={"Team member arranging colourful sticky notes on a wall to plan a creative strategy"} loading={"lazy"}/>
                    </div>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "28px 56px", alignItems: "center", flexDirection: "row-reverse" }}>
                    <div style={{ flex: "1 1 380px", minWidth: 0 }}>
                        <div style={{ font: "500 12.5px 'IBM Plex Mono'", letterSpacing: ".08em", color: "#FF5A4D" }}>{"02"}</div>
                        <h2 style={{ font: "800 clamp(28px,3vw,42px)/1.1 'Outfit'", letterSpacing: "-.03em", margin: "12px 0 16px" }}>{"One idea across multiple formats"}</h2>
                        <p style={{ fontSize: "17px", lineHeight: 1.65, color: "#4A5565", margin: 0, maxWidth: "560px" }}>{"We develop key visuals and adapt them for the placements and formats in the approved brief. This can include social media assets, digital advertising, presentations, brochures, packaging and point-of-sale materials."}</p>
                    </div>
                    <div style={{ position: "relative", overflow: "hidden", flex: "1 1 380px", aspectRatio: "4/3", borderRadius: "14px", background: "#E8E5DD", border: "1px solid #DDD9CF" }}>
                        <img style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block" }} src={"/assets/creative-services/consistency-without.jfif"} alt={"Brand stationery set showing one visual identity applied across several print formats"} loading={"lazy"}/>
                    </div>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "28px 56px", alignItems: "center", flexDirection: "row" }}>
                    <div style={{ flex: "1 1 380px", minWidth: 0 }}>
                        <div style={{ font: "500 12.5px 'IBM Plex Mono'", letterSpacing: ".08em", color: "#B88A00" }}>{"03"}</div>
                        <h2 style={{ font: "800 clamp(28px,3vw,42px)/1.1 'Outfit'", letterSpacing: "-.03em", margin: "12px 0 16px" }}>{"Consistency without repetition"}</h2>
                        <p style={{ fontSize: "17px", lineHeight: 1.65, color: "#4A5565", margin: 0, maxWidth: "560px" }}>{"A strong campaign system allows assets to feel connected while giving each format the flexibility it needs. We use hierarchy, typography, imagery and colour to keep the work recognisably on-brand."}</p>
                    </div>
                    <div style={{ position: "relative", overflow: "hidden", flex: "1 1 380px", aspectRatio: "4/3", borderRadius: "14px", background: "#E8E5DD", border: "1px solid #DDD9CF" }}>
                        <img style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block" }} src={"/assets/creative-services/consistency-without.jfif"} alt={"Circle of colour swatches representing a consistent brand colour palette"} loading={"lazy"}/>
                    </div>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "28px 56px", alignItems: "center", flexDirection: "row-reverse" }}>
                    <div style={{ flex: "1 1 380px", minWidth: 0 }}>
                        <div style={{ font: "500 12.5px 'IBM Plex Mono'", letterSpacing: ".08em", color: "#00BFA6" }}>{"04"}</div>
                        <h2 style={{ font: "800 clamp(28px,3vw,42px)/1.1 'Outfit'", letterSpacing: "-.03em", margin: "12px 0 16px" }}>{" Production-ready deliverables"}</h2>
                        <p style={{ fontSize: "17px", lineHeight: 1.65, color: "#4A5565", margin: 0, maxWidth: "560px" }}>{"The final scope can include master artwork, format adaptations, editable templates and print- or platform-ready files."}</p>
                    </div>
                    <div style={{ position: "relative", overflow: "hidden", flex: "1 1 380px", aspectRatio: "4/3", borderRadius: "14px", background: "#E8E5DD", border: "1px solid #DDD9CF" }}>
                        <img style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block" }} src={"/assets/creative-services/production-ready.jfif"} alt={"Designer's Pantone colour wheel used to specify print-ready colours"} loading={"lazy"}/>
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
