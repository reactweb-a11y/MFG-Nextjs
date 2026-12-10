import Link from "next/link";
import TopBreadcrumbs from "@/components/common/service-inner/TopBreadcrumbs";
import SelectedWork from "@/components/common/service-inner/SelectedWork";
import Questions from "@/components/common/service-inner/Questions";
import Related from "@/components/common/service-inner/Related";
import TalkToOurTeam from "@/components/common/service-inner/TalkToOurTeam";
export const metadata = { "title": "Search Engine Marketing Agency | Paid Search & PPC | Mind Frame", "description": "Reach people actively searching for your products and services. Mind Frame plans and manages paid search campaigns with clear goals and measurement." };
const service = {
  hero: {
    name: "Search Engine Marketing",
    eyebrow: "PERFORMANCE · SEARCH ENGINE MARKETING",
    title: "Show up when intent is already in ",
    highlight: "motion.",
    dark: true,
    large: false
  },
  questions: {
    heading: "Search Engine Marketing, answered.",
    number: "03",
    items: [
      {
        question: "What is the difference between SEO and SEM?",
        answer: "SEO focuses on earning organic search visibility. SEM commonly refers to paid search advertising, where advertisers pay to reach relevant searches."
      },
      {
        question: "Which platforms can paid search include?",
        answer: "Depending on audience and market, campaigns may use Google Ads, Microsoft Advertising and other relevant search placements."
      },
      {
        question: "Do you guarantee leads or a specific cost per lead?",
        answer: "No responsible agency can guarantee a result independent of market conditions, offer, budget and website experience. Goals and measurement should be agreed before launch."
      }
    ]
  },
  related: [
    {
      category: "PERFORMANCE",
      title: "Search Engine Optimization",
      href: "/creative/services/search-engine-optimization"
    },
    {
      category: "PERFORMANCE",
      title: "Social Media Advertising",
      href: "/creative/services/social-media-advertising"
    },
    {
      category: "PERFORMANCE",
      title: "Email Marketing",
      href: "/creative/services/email-marketing"
    }
  ],
  cta: {
    heading: "Want to capture more high-intent demand? Let's review your search opportunity.",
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
                        <p style={{ fontSize: "19px", lineHeight: 1.6, color: "rgba(255,255,255,.75)", maxWidth: "580px", margin: "24px 0 0", textWrap: "pretty" }}>{" Search engine marketing helps businesses reach people who are actively looking for a solution. Mind Frame plans paid search around business objectives, audience intent, relevant keywords, compelling ad messaging and landing-page experience. Campaign decisions should be informed by conversion quality and business value—not clicks alone."}</p>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "36px" }}>
                            <Link style={{ padding: "17px 24px", background: "#FFC400", color: "#0B1220", borderRadius: "6px", fontWeight: 600, fontSize: "16px", boxShadow: "0 8px 24px rgba(255,196,0,.3)" }} href={"/creative/contact"}>{"Talk to our team →"}</Link>
                            <Link style={{ padding: "17px 22px", border: "1.5px solid rgba(255,255,255,.25)", color: "#fff", borderRadius: "6px", fontWeight: 600, fontSize: "16px" }} href={"/creative/work"}>{"See the work"}</Link>
                        </div>
                    </div>
                    <div style={{ position: "relative", overflow: "hidden", aspectRatio: "4/5", maxHeight: "560px", width: "100%", borderRadius: "18px", background: "#13233A", border: "1px solid rgba(255,255,255,.1)" }}>
                        <img style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", display: "block" }} src={"/assets/creative-services/search-engine-marketing.jfif"} alt={"Laptop showing search and advertising performance analytics"}/>
                    </div>
                </div>
            </section>
            <section style={{ maxWidth: "1320px", margin: "0 auto", width: "100%", padding: "clamp(64px,8vw,104px) clamp(18px,4vw,32px) 0" }}>
                <div style={{ font: "500 12.5px 'IBM Plex Mono'", letterSpacing: ".08em", color: "#0D5BD7" }}>{"01 — WHAT WE DO"}</div>
                <h2 style={{ font: "800 clamp(32px,3.6vw,52px)/1.05 'Outfit'", letterSpacing: "-.035em", margin: "14px 0 0", maxWidth: "820px", textWrap: "balance", color: "inherit" }}>{" How the work comes together."}</h2>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,300px),1fr))", gap: "18px", marginTop: "40px" }}>
                    <div style={{ background: "#fff", border: "1px solid #E1DDD3", borderRadius: "16px", padding: "28px", display: "flex", flexDirection: "column", gap: "12px", boxShadow: "inset 0 4px 0 #0D5BD7" }}>
                        <span style={{ font: "500 12px 'IBM Plex Mono'", color: "#5B6675" }}>{"01"}</span>
                        <h3 style={{ font: "700 22px/1.2 'Outfit'", letterSpacing: "-.015em", margin: 0 }}>{"Build the account around intent"}</h3>
                        <p style={{ fontSize: "16px", lineHeight: 1.6, color: "#4A5565", margin: 0 }}>{"We review the offer, target market, conversion goals and search landscape, then organise campaigns and keyword themes around relevant user intent."}</p>
                    </div>
                    <div style={{ background: "#fff", border: "1px solid #E1DDD3", borderRadius: "16px", padding: "28px", display: "flex", flexDirection: "column", gap: "12px", boxShadow: "inset 0 4px 0 #FF5A4D" }}>
                        <span style={{ font: "500 12px 'IBM Plex Mono'", color: "#5B6675" }}>{"02"}</span>
                        <h3 style={{ font: "700 22px/1.2 'Outfit'", letterSpacing: "-.015em", margin: 0 }}>{"Write ads that answer the search"}</h3>
                        <p style={{ fontSize: "16px", lineHeight: 1.6, color: "#4A5565", margin: 0 }}>{"Ad copy should communicate the offer clearly, set accurate expectations and guide users toward a useful next step."}</p>
                    </div>
                    <div style={{ background: "#fff", border: "1px solid #E1DDD3", borderRadius: "16px", padding: "28px", display: "flex", flexDirection: "column", gap: "12px", boxShadow: "inset 0 4px 0 #FFC400" }}>
                        <span style={{ font: "500 12px 'IBM Plex Mono'", color: "#5B6675" }}>{"03"}</span>
                        <h3 style={{ font: "700 22px/1.2 'Outfit'", letterSpacing: "-.015em", margin: 0 }}>{"Connect ads to landing pages"}</h3>
                        <p style={{ fontSize: "16px", lineHeight: 1.6, color: "#4A5565", margin: 0 }}>{"The landing page should continue the promise made in the ad. We review message match, page clarity, forms, mobile usability and conversion tracking."}</p>
                    </div>
                    <div style={{ background: "#fff", border: "1px solid #E1DDD3", borderRadius: "16px", padding: "28px", display: "flex", flexDirection: "column", gap: "12px", boxShadow: "inset 0 4px 0 #00BFA6" }}>
                        <span style={{ font: "500 12px 'IBM Plex Mono'", color: "#5B6675" }}>{"04"}</span>
                        <h3 style={{ font: "700 22px/1.2 'Outfit'", letterSpacing: "-.015em", margin: 0 }}>{"Optimise against meaningful outcomes "}</h3>
                        <p style={{ fontSize: "16px", lineHeight: 1.6, color: "#4A5565", margin: 0 }}>{"Performance reviews can examine search terms, spend, conversion actions, lead quality and opportunities to improve targeting or creative."}</p>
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
