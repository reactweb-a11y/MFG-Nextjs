import Link from "next/link";
import TopBreadcrumbs from "@/components/common/service-inner/TopBreadcrumbs";
import SelectedWork from "@/components/common/service-inner/SelectedWork";
import Questions from "@/components/common/service-inner/Questions";
import Related from "@/components/common/service-inner/Related";
import TalkToOurTeam from "@/components/common/service-inner/TalkToOurTeam";
export const metadata = { "title": "UI/UX Design Agency | User-Centred Digital Experiences | Mind Frame", "description": "Design clearer digital experiences with Mind Frame Global. We bring user needs, business goals and interface design together across websites, apps and digital products." };
const service = {
  hero: {
    name: "UI / UX Design",
    eyebrow: "CREATIVE · UI / UX DESIGN",
    title: "Make every interaction feel clear, considered and ",
    highlight: "useful.",
    dark: true,
    large: false
  },
  questions: {
    heading: "UI / UX Design, answered.",
    number: "03",
    items: [
      {
        question: "What is the difference between UI and UX?",
        answer: "UX focuses on the overall experience and how people complete tasks. UI focuses on the interface elements and visual system people interact with."
      },
      {
        question: "Do you design both websites and mobile apps?",
        answer: "Yes. The design scope can cover responsive websites, web applications and mobile app experiences."
      },
      {
        question: "Can you improve an existing website or app?",
        answer: "Yes. We can review the current experience, identify usability issues and recommend a prioritised redesign."
      }
    ]
  },
  related: [
    {
      category: "CREATIVE",
      title: "Creative Design",
      href: "/creative/services/creative-design"
    },
    {
      category: "CREATIVE",
      title: "2D / 3D Animation",
      href: "/creative/services/2d-3d-animation"
    },
    {
      category: "CREATIVE",
      title: "Corporate Films & TVCs",
      href: "/creative/services/corporate-films-tvcs"
    }
  ],
  cta: {
    heading: "Planning a website, app or product redesign? Let's map the experience before we build it.",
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
                        <p style={{ fontSize: "19px", lineHeight: 1.6, color: "rgba(255,255,255,.75)", maxWidth: "580px", margin: "24px 0 0", textWrap: "pretty" }}>{" Good digital experiences help people understand what to do next. Mind Frame's UI/UX design approach connects user needs with business objectives, creating interfaces that are intuitive, accessible and purposeful. We consider the complete journey—from first impression to the action a visitor or customer needs to complete."}</p>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "36px" }}>
                            <Link style={{ padding: "17px 24px", background: "#FFC400", color: "#0B1220", borderRadius: "6px", fontWeight: 600, fontSize: "16px", boxShadow: "0 8px 24px rgba(255,196,0,.3)" }} href={"/creative/contact"}>{"Talk to our team →"}</Link>
                            <Link style={{ padding: "17px 22px", border: "1.5px solid rgba(255,255,255,.25)", color: "#fff", borderRadius: "6px", fontWeight: 600, fontSize: "16px" }} href={"/creative/work"}>{"See the work"}</Link>
                        </div>
                    </div>
                    <div style={{ position: "relative", overflow: "hidden", aspectRatio: "16/9", width: "100%", borderRadius: "18px", background: "#13233A", border: "1px solid rgba(255,255,255,.1)" }}>
                        <img style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" }} src={"/assets/creative-services/My Jmart PC.jfif"} alt={"My Jmart grocery e-commerce website UI design shown on desktop, laptop and tablet screens"}/>
                    </div>
                </div>
            </section>
            <section style={{ maxWidth: "1320px", margin: "0 auto", width: "100%", padding: "clamp(64px,8vw,104px) clamp(18px,4vw,32px) 0" }}>
                <div style={{ font: "500 12.5px 'IBM Plex Mono'", letterSpacing: ".08em", color: "#0D5BD7" }}>{"01 — WHAT WE DO"}</div>
                <h2 style={{ font: "800 clamp(32px,3.6vw,52px)/1.05 'Outfit'", letterSpacing: "-.035em", margin: "14px 0 0", maxWidth: "820px", textWrap: "balance", color: "inherit" }}>{" How the work comes together."}</h2>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,300px),1fr))", gap: "18px", marginTop: "40px" }}>
                    <div style={{ background: "#fff", border: "1px solid #E1DDD3", borderRadius: "16px", padding: "28px", display: "flex", flexDirection: "column", gap: "12px", boxShadow: "inset 0 4px 0 #0D5BD7" }}>
                        <span style={{ font: "500 12px 'IBM Plex Mono'", color: "#5B6675" }}>{"01"}</span>
                        <h3 style={{ font: "700 22px/1.2 'Outfit'", letterSpacing: "-.015em", margin: 0 }}>{"Start with the user journey"}</h3>
                        <p style={{ fontSize: "16px", lineHeight: 1.6, color: "#4A5565", margin: 0 }}>{"We examine the audience, context, tasks and friction points that shape the experience. Where appropriate, this includes stakeholder interviews, journey mapping, content structure and review of existing analytics or user feedback."}</p>
                    </div>
                    <div style={{ background: "#fff", border: "1px solid #E1DDD3", borderRadius: "16px", padding: "28px", display: "flex", flexDirection: "column", gap: "12px", boxShadow: "inset 0 4px 0 #FF5A4D" }}>
                        <span style={{ font: "500 12px 'IBM Plex Mono'", color: "#5B6675" }}>{"02"}</span>
                        <h3 style={{ font: "700 22px/1.2 'Outfit'", letterSpacing: "-.015em", margin: 0 }}>{"Structure before surface"}</h3>
                        <p style={{ fontSize: "16px", lineHeight: 1.6, color: "#4A5565", margin: 0 }}>{"We organise information, define navigation and map key flows before moving into interface design. Wireframes and prototypes help teams review the experience early and align on functionality."}</p>
                    </div>
                    <div style={{ background: "#fff", border: "1px solid #E1DDD3", borderRadius: "16px", padding: "28px", display: "flex", flexDirection: "column", gap: "12px", boxShadow: "inset 0 4px 0 #FFC400" }}>
                        <span style={{ font: "500 12px 'IBM Plex Mono'", color: "#5B6675" }}>{"03"}</span>
                        <h3 style={{ font: "700 22px/1.2 'Outfit'", letterSpacing: "-.015em", margin: 0 }}>{"Interfaces built for real use"}</h3>
                        <p style={{ fontSize: "16px", lineHeight: 1.6, color: "#4A5565", margin: 0 }}>{"Visual design brings hierarchy, consistency and brand character to the product. We consider responsive behaviour, interaction states, readability and accessibility as part of the design process."}</p>
                    </div>
                    <div style={{ background: "#fff", border: "1px solid #E1DDD3", borderRadius: "16px", padding: "28px", display: "flex", flexDirection: "column", gap: "12px", boxShadow: "inset 0 4px 0 #00BFA6" }}>
                        <span style={{ font: "500 12px 'IBM Plex Mono'", color: "#5B6675" }}>{"04"}</span>
                        <h3 style={{ font: "700 22px/1.2 'Outfit'", letterSpacing: "-.015em", margin: 0 }}>{"Design handover and collaboration "}</h3>
                        <p style={{ fontSize: "16px", lineHeight: 1.6, color: "#4A5565", margin: 0 }}>{"The final scope can include user flows, wireframes, high-fidelity screens, clickable prototypes and design specifications for development teams. "}</p>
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
