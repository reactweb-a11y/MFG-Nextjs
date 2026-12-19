import Link from "next/link";
import SelectedWork from "../../../../components/work/SelectedWork";
export const metadata = {
  title: "Creative Design Agency | Campaigns, Graphics & Brand Assets",
  description:
    "Mind Frame Global creates campaign visuals, graphic design and marketing assets that translate brand strategy into clear, consistent communication.",
};
export default function Page() {
  return (
    <main>
      <section
        style={{
          maxWidth: "1320px",
          margin: "0 auto",
          width: "100%",
          padding: "clamp(40px,6vw,64px) clamp(18px,4vw,32px) 0",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,480px),1fr))",
            gap: "24px 56px",
            alignItems: "end",
          }}
        >
          <div>
            <nav aria-label="Breadcrumb" className="service-breadcrumb">
              <Link href="/creative">Creative Hub</Link>
              <span>/</span>
              <Link href="/creative/services">{"Services"}</Link>
              <span>/</span>
              <span aria-current="page">{"Creative Design"}</span>
            </nav>
            <div className="service-eyebrow">
              {"CREATIVE · CREATIVE DESIGN"}
            </div>
            <h1 className="service-title">
              {"Make the idea visible. Make the message "}
              <span>{"matter."}</span>
            </h1>
          </div>
          <div>
            <p
              style={{
                fontSize: "18px",
                lineHeight: 1.6,
                color: "#4A5565",
                margin: 0,
                maxWidth: "560px",
              }}
            >
              {
                "Creative design gives a brand's message a visual form. We create communication that is recognisable, relevant to its audience and consistent with the brand—whether it appears in a campaign, social feed, presentation, packaging or printed piece. Our process starts with the message and the audience, then builds a visual response around the objective."
              }
            </p>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "12px",
                marginTop: "28px",
              }}
            >
              <Link
                style={{
                  padding: "17px 24px",
                  background: "#FFC400",
                  color: "#0B1220",
                  borderRadius: "6px",
                  fontWeight: 600,
                  fontSize: "16px",
                  boxShadow: "0 8px 24px rgba(255,196,0,.3)",
                }}
                href={"/creative/contact"}
              >
                {"Talk to our team →"}
              </Link>
              <Link
                style={{
                  padding: "17px 22px",
                  border: "1.5px solid #C9C4B8",
                  color: "#0A1626",
                  borderRadius: "6px",
                  fontWeight: 600,
                  fontSize: "16px",
                }}
                href={"/creative/work"}
              >
                {"See the work"}
              </Link>
            </div>
          </div>
        </div>
        <div
          style={{
            position: "relative",
            overflow: "hidden",
            aspectRatio: "21/9",
            marginTop: "clamp(36px,5vw,56px)",
            borderRadius: "18px",
            background: "#E8E5DD",
            border: "1px solid #DDD9CF",
          }}
        >
          <img
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
            }}
            src={"/assets/creative-services/message-matter.png"}
            alt={
              "Designer working at a desk in a bright, plant-filled creative studio"
            }
          />
        </div>
      </section>
      <section
        style={{
          maxWidth: "1320px",
          margin: "0 auto",
          width: "100%",
          padding: "clamp(48px,6vw,80px) clamp(18px,4vw,32px) 0",
          display: "grid",
          gap: "clamp(40px,5vw,64px)",
        }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "28px 56px",
            alignItems: "center",
            flexDirection: "row",
          }}
        >
          <div style={{ flex: "1 1 380px", minWidth: 0 }}>
            <div
              style={{
                font: "500 12.5px 'IBM Plex Mono'",
                letterSpacing: ".08em",
                color: "#0D5BD7",
              }}
            >
              {"01"}
            </div>
            <h2
              style={{
                font: "800 clamp(28px,3vw,42px)/1.1 'Outfit'",
                letterSpacing: "-.03em",
                margin: "12px 0 16px",
              }}
            >
              {"Creative grounded in strategy"}
            </h2>
            <p
              style={{
                fontSize: "17px",
                lineHeight: 1.65,
                color: "#4A5565",
                margin: 0,
                maxWidth: "560px",
              }}
            >
              {
                "Before designing, we clarify what the communication needs to achieve, who it needs to reach and what the audience should understand or do."
              }
            </p>
          </div>
          <div
            style={{
              position: "relative",
              overflow: "hidden",
              flex: "1 1 380px",
              aspectRatio: "4/3",
              borderRadius: "14px",
              background: "#E8E5DD",
              border: "1px solid #DDD9CF",
            }}
          >
            <img
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
              src={"/assets/creative-services/one-idea.jfif"}
              alt={
                "Team member arranging colourful sticky notes on a wall to plan a creative strategy"
              }
              loading={"lazy"}
            />
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "28px 56px",
            alignItems: "center",
            flexDirection: "row-reverse",
          }}
        >
          <div style={{ flex: "1 1 380px", minWidth: 0 }}>
            <div
              style={{
                font: "500 12.5px 'IBM Plex Mono'",
                letterSpacing: ".08em",
                color: "#FF5A4D",
              }}
            >
              {"02"}
            </div>
            <h2
              style={{
                font: "800 clamp(28px,3vw,42px)/1.1 'Outfit'",
                letterSpacing: "-.03em",
                margin: "12px 0 16px",
              }}
            >
              {"One idea across multiple formats"}
            </h2>
            <p
              style={{
                fontSize: "17px",
                lineHeight: 1.65,
                color: "#4A5565",
                margin: 0,
                maxWidth: "560px",
              }}
            >
              {
                "We develop key visuals and adapt them for the placements and formats in the approved brief. This can include social media assets, digital advertising, presentations, brochures, packaging and point-of-sale materials."
              }
            </p>
          </div>
          <div
            style={{
              position: "relative",
              overflow: "hidden",
              flex: "1 1 380px",
              aspectRatio: "4/3",
              borderRadius: "14px",
              background: "#E8E5DD",
              border: "1px solid #DDD9CF",
            }}
          >
            <img
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
              src={"/assets/creative-services/consistency-without.jfif"}
              alt={
                "Brand stationery set showing one visual identity applied across several print formats"
              }
              loading={"lazy"}
            />
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "28px 56px",
            alignItems: "center",
            flexDirection: "row",
          }}
        >
          <div style={{ flex: "1 1 380px", minWidth: 0 }}>
            <div
              style={{
                font: "500 12.5px 'IBM Plex Mono'",
                letterSpacing: ".08em",
                color: "#B88A00",
              }}
            >
              {"03"}
            </div>
            <h2
              style={{
                font: "800 clamp(28px,3vw,42px)/1.1 'Outfit'",
                letterSpacing: "-.03em",
                margin: "12px 0 16px",
              }}
            >
              {"Consistency without repetition"}
            </h2>
            <p
              style={{
                fontSize: "17px",
                lineHeight: 1.65,
                color: "#4A5565",
                margin: 0,
                maxWidth: "560px",
              }}
            >
              {
                "A strong campaign system allows assets to feel connected while giving each format the flexibility it needs. We use hierarchy, typography, imagery and colour to keep the work recognisably on-brand."
              }
            </p>
          </div>
          <div
            style={{
              position: "relative",
              overflow: "hidden",
              flex: "1 1 380px",
              aspectRatio: "4/3",
              borderRadius: "14px",
              background: "#E8E5DD",
              border: "1px solid #DDD9CF",
            }}
          >
            <img
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
              src={"/assets/creative-services/consistency-without.jfif"}
              alt={
                "Circle of colour swatches representing a consistent brand colour palette"
              }
              loading={"lazy"}
            />
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "28px 56px",
            alignItems: "center",
            flexDirection: "row-reverse",
          }}
        >
          <div style={{ flex: "1 1 380px", minWidth: 0 }}>
            <div
              style={{
                font: "500 12.5px 'IBM Plex Mono'",
                letterSpacing: ".08em",
                color: "#00BFA6",
              }}
            >
              {"04"}
            </div>
            <h2
              style={{
                font: "800 clamp(28px,3vw,42px)/1.1 'Outfit'",
                letterSpacing: "-.03em",
                margin: "12px 0 16px",
              }}
            >
              {" Production-ready deliverables"}
            </h2>
            <p
              style={{
                fontSize: "17px",
                lineHeight: 1.65,
                color: "#4A5565",
                margin: 0,
                maxWidth: "560px",
              }}
            >
              {
                "The final scope can include master artwork, format adaptations, editable templates and print- or platform-ready files."
              }
            </p>
          </div>
          <div
            style={{
              position: "relative",
              overflow: "hidden",
              flex: "1 1 380px",
              aspectRatio: "4/3",
              borderRadius: "14px",
              background: "#E8E5DD",
              border: "1px solid #DDD9CF",
            }}
          >
            <img
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
              src={"/assets/creative-services/production-ready.jfif"}
              alt={
                "Designer's Pantone colour wheel used to specify print-ready colours"
              }
              loading={"lazy"}
            />
          </div>
        </div>
      </section>
      <SelectedWork category="creative-design" />
      <section className="service-faq">
        <div>
          <div className="service-section-label">03 — QUESTIONS</div>
          <h2>{"Creative Design, answered."}</h2>
        </div>
        <div className="service-faq-list">
          <details name="service-faq">
            <summary>
              {"What types of creative design do you provide?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "Depending on the brief, work can include campaign key visuals, social media graphics, brochures, presentations, packaging, digital ads and print collateral."
              }
            </p>
          </details>
          <details name="service-faq">
            <summary>
              {"Can you work within existing brand guidelines?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "Yes. We can apply an established identity system or help clarify guidelines when the current rules are incomplete."
              }
            </p>
          </details>
          <details name="service-faq">
            <summary>
              {"Do you provide ongoing design support?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "Ongoing creative support can be structured around agreed deliverables, timelines, review cycles and monthly priorities."
              }
            </p>
          </details>
        </div>
      </section>
      <nav aria-label="Related services" className="service-related">
        <div className="service-section-label">RELATED SERVICES</div>
        <div className="service-related-grid">
          <Link href="/creative/services/2d-3d-animation">
            <span>
              <small>{"CREATIVE"}</small>
              <strong>{"2D / 3D Animation"}</strong>
            </span>
            <span className="service-related-arrow" aria-hidden="true">
              →
            </span>
          </Link>
          <Link href="/creative/services/corporate-films-tvcs">
            <span>
              <small>{"CREATIVE"}</small>
              <strong>{"Corporate Films & TVCs"}</strong>
            </span>
            <span className="service-related-arrow" aria-hidden="true">
              →
            </span>
          </Link>
          <Link href="/creative/services/print-advertising">
            <span>
              <small>{"CREATIVE"}</small>
              <strong>{"Print Advertising"}</strong>
            </span>
            <span className="service-related-arrow" aria-hidden="true">
              →
            </span>
          </Link>
        </div>
      </nav>
      <section id="service-contact" className="service-cta">
        <div className="service-cta-inner">
          <div>
            <h2>
              {
                "Need creative that works across every customer touchpoint? Share your brief with Mind Frame."
              }
            </h2>
          </div>
          <Link href="/creative/contact">{"Talk to our team →"}</Link>
        </div>
      </section>
    </main>
  );
}
