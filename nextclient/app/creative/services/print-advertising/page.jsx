import Link from "next/link";
import TopBreadcrumbs from "@/components/common/service-inner/TopBreadcrumbs";
import SelectedWork from "@/components/common/service-inner/SelectedWork";
import Questions from "@/components/common/service-inner/Questions";
import Related from "@/components/common/service-inner/Related";
import TalkToOurTeam from "@/components/common/service-inner/TalkToOurTeam";
export const metadata = { "title": "Print & Outdoor Advertising Design | Mind Frame Global", "description": "Create clear, high-impact print, outdoor and point-of-sale advertising with Mind Frame Global. Campaign thinking designed for real-world attention." };
const service = {
  hero: {
    name: "Print Advertising",
    eyebrow: "CREATIVE · PRINT ADVERTISING",
    title: "Make the message land—in one ",
    highlight: "glance.",
    dark: false,
    large: false
  },
  questions: {
    heading: "Print Advertising, answered.",
    number: "03",
    items: [
      {
        question: "Do you design outdoor advertising?",
        answer: "Yes. Creative can include billboards, transit, retail displays and other out-of-home formats, subject to the campaign brief."
      },
      {
        question: "Can you adapt digital campaign artwork for print?",
        answer: "Yes, where the concept and assets are suitable. We adapt the layout and production files to the requirements of each placement."
      },
      {
        question: "Do you manage printing and media placement?",
        answer: "Printing, vendor coordination and media buying can be scoped separately and confirmed according to project requirements."
      }
    ]
  },
  related: [
    {
      category: "BRANDING",
      title: "Brand Strategy",
      href: "/creative/services/brand-strategy"
    },
    {
      category: "BRANDING",
      title: "Brand Identity",
      href: "/creative/services/brand-identity"
    },
    {
      category: "BRANDING",
      title: "Brand Guidelines",
      href: "/creative/services/brand-guidelines"
    }
  ],
  cta: {
    heading: "Have a campaign that needs to stand out in the physical world? Let's plan the creative.",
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
                        <p style={{ fontSize: "18px", lineHeight: 1.6, color: "#4A5565", margin: 0, maxWidth: "560px" }}>{"Print and outdoor advertising compete with movement, distance, time and distraction. The message has to be understood quickly and remembered. We develop print and out-of-home creative around the audience, placement, viewing conditions and campaign objective, keeping the idea clear and the brand recognisable."}</p>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "28px" }}>
                            <Link style={{ padding: "17px 24px", background: "#FFC400", color: "#0B1220", borderRadius: "6px", fontWeight: 600, fontSize: "16px", boxShadow: "0 8px 24px rgba(255,196,0,.3)" }} href={"/creative/contact"}>{"Talk to our team →"}</Link>
                            <Link style={{ padding: "17px 22px", border: "1.5px solid #C9C4B8", color: "#0A1626", borderRadius: "6px", fontWeight: 600, fontSize: "16px" }} href={"/creative/work"}>{"See the work"}</Link>
                        </div>
                    </div>
                </div>
                <div style={{ position: "relative", overflow: "hidden", aspectRatio: "21/9", marginTop: "clamp(36px,5vw,56px)", borderRadius: "18px", background: "#E8E5DD", border: "1px solid #DDD9CF" }}>
                    <img style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 40%", display: "block" }} src={"/assets/creative-services/hoarding.jpg"} alt={"Large blank outdoor billboard ready for an advertising campaign"}/>
                </div>
            </section>
            <section style={{ maxWidth: "1320px", margin: "0 auto", width: "100%", padding: "clamp(48px,6vw,80px) clamp(18px,4vw,32px) 0", display: "grid", gap: "clamp(40px,5vw,64px)" }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "28px 56px", alignItems: "center", flexDirection: "row" }}>
                    <div style={{ flex: "1 1 380px", minWidth: 0 }}>
                        <div style={{ font: "500 12.5px 'IBM Plex Mono'", letterSpacing: ".08em", color: "#0D5BD7" }}>{"01"}</div>
                        <h2 style={{ font: "800 clamp(28px,3vw,42px)/1.1 'Outfit'", letterSpacing: "-.03em", margin: "12px 0 16px" }}>{"Design for the viewing context"}</h2>
                        <p style={{ fontSize: "17px", lineHeight: 1.65, color: "#4A5565", margin: 0, maxWidth: "560px" }}>{"A newspaper ad, roadside billboard, transit placement and in-store display each demand a different communication hierarchy. We consider format, viewing distance, dwell time and surrounding visual noise."}</p>
                    </div>
                    <div style={{ position: "relative", overflow: "hidden", flex: "1 1 380px", aspectRatio: "4/3", borderRadius: "14px", background: "#E8E5DD", border: "1px solid #DDD9CF" }}>
                        <img style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block" }} src={"/assets/creative-services/hoarding-2.png"} alt={"Newspaper lying on a white table, representing print advertising placements"} loading={"lazy"}/>
                    </div>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "28px 56px", alignItems: "center", flexDirection: "row-reverse" }}>
                    <div style={{ flex: "1 1 380px", minWidth: 0 }}>
                        <div style={{ font: "500 12.5px 'IBM Plex Mono'", letterSpacing: ".08em", color: "#FF5A4D" }}>{"02"}</div>
                        <h2 style={{ font: "800 clamp(28px,3vw,42px)/1.1 'Outfit'", letterSpacing: "-.03em", margin: "12px 0 16px" }}>{"One campaign idea, adapted intelligently"}</h2>
                        <p style={{ fontSize: "17px", lineHeight: 1.65, color: "#4A5565", margin: 0, maxWidth: "560px" }}>{"We develop the core message and visual direction, then adapt it to approved sizes and placements while protecting consistency. "}</p>
                    </div>
                    <div style={{ position: "relative", overflow: "hidden", flex: "1 1 380px", aspectRatio: "4/3", borderRadius: "14px", background: "#E8E5DD", border: "1px solid #DDD9CF" }}>
                        <img style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block" }} src={"/assets/creative-services/hoarding-3.jpg"} alt={"Branded print materials showing one design adapted across several formats"} loading={"lazy"}/>
                    </div>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "28px 56px", alignItems: "center", flexDirection: "row" }}>
                    <div style={{ flex: "1 1 380px", minWidth: 0 }}>
                        <div style={{ font: "500 12.5px 'IBM Plex Mono'", letterSpacing: ".08em", color: "#B88A00" }}>{"03"}</div>
                        <h2 style={{ font: "800 clamp(28px,3vw,42px)/1.1 'Outfit'", letterSpacing: "-.03em", margin: "12px 0 16px" }}>{" Production-aware artwork"}</h2>
                        <p style={{ fontSize: "17px", lineHeight: 1.65, color: "#4A5565", margin: 0, maxWidth: "560px" }}>{"We consider dimensions, bleed, resolution, colour requirements, material and vendor specifications as part of final artwork preparation."}</p>
                    </div>
                    <div style={{ position: "relative", overflow: "hidden", flex: "1 1 380px", aspectRatio: "4/3", borderRadius: "14px", background: "#E8E5DD", border: "1px solid #DDD9CF" }}>
                        <img style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block" }} src={"/assets/creative-services/hoarding-4.jpg"} alt={"Pantone colour wheel used to specify print colours"} loading={"lazy"}/>
                    </div>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "28px 56px", alignItems: "center", flexDirection: "row-reverse" }}>
                    <div style={{ flex: "1 1 380px", minWidth: 0 }}>
                        <div style={{ font: "500 12.5px 'IBM Plex Mono'", letterSpacing: ".08em", color: "#00BFA6" }}>{"04"}</div>
                        <h2 style={{ font: "800 clamp(28px,3vw,42px)/1.1 'Outfit'", letterSpacing: "-.03em", margin: "12px 0 16px" }}>{"Connected to the wider campaign"}</h2>
                        <p style={{ fontSize: "17px", lineHeight: 1.65, color: "#4A5565", margin: 0, maxWidth: "560px" }}>{"Print and outdoor can reinforce digital campaigns, product launches, retail activity and local awareness when the message and timing are aligned."}</p>
                    </div>
                    <div style={{ position: "relative", overflow: "hidden", flex: "1 1 380px", aspectRatio: "4/3", borderRadius: "14px", background: "#E8E5DD", border: "1px solid #DDD9CF" }}>
                        <img style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block" }} src={"/assets/creative-services/arjit.jpg"} alt={"Two colleagues planning how print and digital campaign activity connect"} loading={"lazy"}/>
                    </div>
                </div>
            </section>
            <section style={{ maxWidth: "1320px", margin: "0 auto", width: "100%", padding: "clamp(64px,8vw,104px) clamp(18px,4vw,32px) 0" }}>
                <div style={{ font: "500 12.5px 'IBM Plex Mono'", letterSpacing: ".08em", color: "#00BFA6" }}>{"DELIVERABLES"}</div>
                <h2 style={{ font: "800 clamp(32px,3.6vw,52px)/1.05 'Outfit'", letterSpacing: "-.035em", margin: "14px 0 14px", maxWidth: "720px", textWrap: "balance" }}>{" Production-ready deliverables."}</h2>
                <p style={{ fontSize: "17px", lineHeight: 1.65, color: "#4A5565", margin: 0, maxWidth: "620px" }}>{"Every file leaves our studio checked, labelled and ready for your printer, media owner or installation vendor."}</p>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,360px),1fr))", gap: "16px", marginTop: "36px" }}>
                    <div style={{ background: "#fff", border: "1px solid #E1DDD3", borderRadius: "14px", padding: "26px" }}>
                        <div style={{ font: "500 12px 'IBM Plex Mono'", color: "#0D5BD7", letterSpacing: ".08em" }}>{"01"}</div>
                        <div style={{ font: "700 21px 'Outfit'", margin: "10px 0 8px" }}>{"Print-ready artwork"}</div>
                        <div style={{ fontSize: "15.5px", lineHeight: 1.6, color: "#4A5565" }}>{"Press-ready PDFs with correct bleed, crop marks, CMYK or Pantone colour and embedded fonts."}</div>
                    </div>
                    <div style={{ background: "#fff", border: "1px solid #E1DDD3", borderRadius: "14px", padding: "26px" }}>
                        <div style={{ font: "500 12px 'IBM Plex Mono'", color: "#FF5A4D", letterSpacing: ".08em" }}>{"02"}</div>
                        <div style={{ font: "700 21px 'Outfit'", margin: "10px 0 8px" }}>{"Outdoor & large-format files"}</div>
                        <div style={{ fontSize: "15.5px", lineHeight: 1.6, color: "#4A5565" }}>{"Billboard, transit and hoarding artwork scaled to vendor dimensions with the right resolution for viewing distance."}</div>
                    </div>
                    <div style={{ background: "#fff", border: "1px solid #E1DDD3", borderRadius: "14px", padding: "26px" }}>
                        <div style={{ font: "500 12px 'IBM Plex Mono'", color: "#B88A00", letterSpacing: ".08em" }}>{"03"}</div>
                        <div style={{ font: "700 21px 'Outfit'", margin: "10px 0 8px" }}>{"Multi-size adaptations"}</div>
                        <div style={{ fontSize: "15.5px", lineHeight: 1.6, color: "#4A5565" }}>{"One approved concept resized across every agreed placement, from press ads to in-store displays."}</div>
                    </div>
                    <div style={{ background: "#fff", border: "1px solid #E1DDD3", borderRadius: "14px", padding: "26px" }}>
                        <div style={{ font: "500 12px 'IBM Plex Mono'", color: "#00BFA6", letterSpacing: ".08em" }}>{"04"}</div>
                        <div style={{ font: "700 21px 'Outfit'", margin: "10px 0 8px" }}>{"Point-of-sale materials"}</div>
                        <div style={{ fontSize: "15.5px", lineHeight: 1.6, color: "#4A5565" }}>{"Standees, shelf talkers, posters and counter displays prepared to retailer and material specifications."}</div>
                    </div>
                    <div style={{ background: "#fff", border: "1px solid #E1DDD3", borderRadius: "14px", padding: "26px" }}>
                        <div style={{ font: "500 12px 'IBM Plex Mono'", color: "#0D5BD7", letterSpacing: ".08em" }}>{"05"}</div>
                        <div style={{ font: "700 21px 'Outfit'", margin: "10px 0 8px" }}>{"Specification sheet"}</div>
                        <div style={{ fontSize: "15.5px", lineHeight: 1.6, color: "#4A5565" }}>{"A clear spec for every file: sizes, colour values, materials, finishes and quantities, so nothing is guessed."}</div>
                    </div>
                    <div style={{ background: "#fff", border: "1px solid #E1DDD3", borderRadius: "14px", padding: "26px" }}>
                        <div style={{ font: "500 12px 'IBM Plex Mono'", color: "#FF5A4D", letterSpacing: ".08em" }}>{"06"}</div>
                        <div style={{ font: "700 21px 'Outfit'", margin: "10px 0 8px" }}>{"Source files & vendor handoff"}</div>
                        <div style={{ fontSize: "15.5px", lineHeight: 1.6, color: "#4A5565" }}>{"Organised, editable source files and a vendor pack, with proofing support where scoped."}</div>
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
