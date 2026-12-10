import Link from "next/link";
import TopBreadcrumbs from "@/components/common/service-inner/TopBreadcrumbs";
import SelectedWork from "@/components/common/service-inner/SelectedWork";
import Questions from "@/components/common/service-inner/Questions";
import Related from "@/components/common/service-inner/Related";
import TalkToOurTeam from "@/components/common/service-inner/TalkToOurTeam";
export const metadata = { "title": "Content Marketing Agency | Strategy, Editorial & Thought Leadership", "description": "Create useful, search-informed content that answers customer questions, builds trust and supports business growth with Mind Frame Global." };
const service = {
  hero: {
    name: "Content Marketing",
    eyebrow: "PERFORMANCE · CONTENT MARKETING",
    title: "Give your audience something worth coming back ",
    highlight: "for.",
    dark: false,
    large: false
  },
  questions: {
    heading: "Content Marketing, answered.",
    number: "03",
    items: [
      {
        question: "What does a content marketing strategy include?",
        answer: "It can include audience research, topic architecture, editorial priorities, formats, distribution, internal linking and measurement."
      },
      {
        question: "Does content marketing help SEO?",
        answer: "Useful content can support organic discovery when it satisfies search intent and is part of a technically accessible, well-structured website."
      },
      {
        question: "Can you create thought leadership content?",
        answer: "Yes. Thought leadership can be developed from subject-matter expertise, interviews, original perspectives and approved company insights."
      }
    ]
  },
  related: [
    {
      category: "CREATIVE",
      title: "Logo Design",
      href: "/creative/services/logo-design"
    },
    {
      category: "CREATIVE",
      title: "UI / UX Design",
      href: "/creative/services/ui-ux-design"
    },
    {
      category: "CREATIVE",
      title: "Creative Design",
      href: "/creative/services/creative-design"
    }
  ],
  cta: {
    heading: "Have expertise your audience needs to hear? Let's build a content programme around it.",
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
                        <p style={{ fontSize: "18px", lineHeight: 1.6, color: "#4A5565", margin: 0, maxWidth: "560px" }}>{"Content marketing helps a business earn attention by being genuinely useful. Mind Frame develops content programmes that connect audience questions with business expertise and search intent. The work can include service-page content, articles, guides, case studies, thought leadership and supporting creative formats."}</p>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "28px" }}>
                            <Link style={{ padding: "17px 24px", background: "#FFC400", color: "#0B1220", borderRadius: "6px", fontWeight: 600, fontSize: "16px", boxShadow: "0 8px 24px rgba(255,196,0,.3)" }} href={"/creative/contact"}>{"Talk to our team →"}</Link>
                            <Link style={{ padding: "17px 22px", border: "1.5px solid #C9C4B8", color: "#0A1626", borderRadius: "6px", fontWeight: 600, fontSize: "16px" }} href={"/creative/work"}>{"See the work"}</Link>
                        </div>
                    </div>
                </div>
                <div style={{ position: "relative", overflow: "hidden", aspectRatio: "21/9", marginTop: "clamp(36px,5vw,56px)", borderRadius: "18px", background: "#E8E5DD", border: "1px solid #DDD9CF" }}>
                    <img style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 45%", display: "block" }} src={"/assets/creative-services/content-marketing-1.jpg"} alt={"Writer working on a laptop with notes and coffee, creating content"}/>
                </div>
            </section>
            <section style={{ maxWidth: "1320px", margin: "0 auto", width: "100%", padding: "clamp(48px,6vw,80px) clamp(18px,4vw,32px) 0", display: "grid", gap: "clamp(40px,5vw,64px)" }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "28px 56px", alignItems: "center", flexDirection: "row" }}>
                    <div style={{ flex: "1 1 380px", minWidth: 0 }}>
                        <div style={{ font: "500 12.5px 'IBM Plex Mono'", letterSpacing: ".08em", color: "#0D5BD7" }}>{"01"}</div>
                        <h2 style={{ font: "800 clamp(28px,3vw,42px)/1.1 'Outfit'", letterSpacing: "-.03em", margin: "12px 0 16px" }}>{"Start with audience questions"}</h2>
                        <p style={{ fontSize: "17px", lineHeight: 1.65, color: "#4A5565", margin: 0, maxWidth: "560px" }}>{"We identify the questions, concerns and decisions that shape the customer journey, then map them to relevant content themes."}</p>
                    </div>
                    <div style={{ position: "relative", overflow: "hidden", flex: "1 1 380px", aspectRatio: "4/3", borderRadius: "14px", background: "#E8E5DD", border: "1px solid #DDD9CF" }}>
                        <img style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block" }} src={"/assets/creative-services/content-marketing-2.jpg"} alt={"People in discussion, researching audience questions and needs"} loading={"lazy"}/>
                    </div>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "28px 56px", alignItems: "center", flexDirection: "row-reverse" }}>
                    <div style={{ flex: "1 1 380px", minWidth: 0 }}>
                        <div style={{ font: "500 12.5px 'IBM Plex Mono'", letterSpacing: ".08em", color: "#FF5A4D" }}>{"02"}</div>
                        <h2 style={{ font: "800 clamp(28px,3vw,42px)/1.1 'Outfit'", letterSpacing: "-.03em", margin: "12px 0 16px" }}>{"Build an editorial architecture"}</h2>
                        <p style={{ fontSize: "17px", lineHeight: 1.65, color: "#4A5565", margin: 0, maxWidth: "560px" }}>{"Topics are organised around services, industries and customer needs so that each asset has a clear purpose and supports related pages."}</p>
                    </div>
                    <div style={{ position: "relative", overflow: "hidden", flex: "1 1 380px", aspectRatio: "4/3", borderRadius: "14px", background: "#E8E5DD", border: "1px solid #DDD9CF" }}>
                        <img style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block" }} src={"/assets/creative-services/content-marketing-3.jpg"} alt={"Content planning board with sticky notes, organising an editorial structure"} loading={"lazy"}/>
                    </div>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "28px 56px", alignItems: "center", flexDirection: "row" }}>
                    <div style={{ flex: "1 1 380px", minWidth: 0 }}>
                        <div style={{ font: "500 12.5px 'IBM Plex Mono'", letterSpacing: ".08em", color: "#B88A00" }}>{"03"}</div>
                        <h2 style={{ font: "800 clamp(28px,3vw,42px)/1.1 'Outfit'", letterSpacing: "-.03em", margin: "12px 0 16px" }}>{"Create credible, useful content"}</h2>
                        <p style={{ fontSize: "17px", lineHeight: 1.65, color: "#4A5565", margin: 0, maxWidth: "560px" }}>{"Content should be accurate, specific, well structured and supported by real expertise. We avoid generic articles created only to repeat keywords."}</p>
                    </div>
                    <div style={{ position: "relative", overflow: "hidden", flex: "1 1 380px", aspectRatio: "4/3", borderRadius: "14px", background: "#E8E5DD", border: "1px solid #DDD9CF" }}>
                        <img style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block" }} src={"/assets/creative-services/content-marketing-4.jpg"} alt={"Person writing in a notebook, creating credible and useful content"} loading={"lazy"}/>
                    </div>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "28px 56px", alignItems: "center", flexDirection: "row-reverse" }}>
                    <div style={{ flex: "1 1 380px", minWidth: 0 }}>
                        <div style={{ font: "500 12.5px 'IBM Plex Mono'", letterSpacing: ".08em", color: "#00BFA6" }}>{"04"}</div>
                        <h2 style={{ font: "800 clamp(28px,3vw,42px)/1.1 'Outfit'", letterSpacing: "-.03em", margin: "12px 0 16px" }}>{"Connect content to action"}</h2>
                        <p style={{ fontSize: "17px", lineHeight: 1.65, color: "#4A5565", margin: 0, maxWidth: "560px" }}>{"Internal links, relevant calls to action and useful next steps help readers move from learning to evaluating a solution."}</p>
                    </div>
                    <div style={{ position: "relative", overflow: "hidden", flex: "1 1 380px", aspectRatio: "4/3", borderRadius: "14px", background: "#E8E5DD", border: "1px solid #DDD9CF" }}>
                        <img style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block" }} src={"/assets/creative-services/content-marketing-5.jpg"} alt={"Analytics on a laptop showing readers moving from content to action"} loading={"lazy"}/>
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
