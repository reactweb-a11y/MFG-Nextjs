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
      <section className="ui-container-hero">
        <div className="ui-grid-adaptive-3">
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
            <p className="ui-body-copy-muted-18-2">
              {
                "Creative design gives a brand's message a visual form. We create communication that is recognisable, relevant to its audience and consistent with the brand—whether it appears in a campaign, social feed, presentation, packaging or printed piece. Our process starts with the message and the audience, then builds a visual response around the objective."
              }
            </p>
            <div className="ui-row-wrap-12-2">
              <Link className="ui-button-accent" href={"/creative/contact"}>
                {"Talk to our team →"}
              </Link>
              <Link className="ui-button-outline" href={"/creative/work"}>
                {"See the work"}
              </Link>
            </div>
          </div>
        </div>
        <div className="ui-card-2">
          <img
            className="ui-image-cover"
            src={"/assets/creative-services/message-matter.png"}
            alt={
              "Designer working at a desk in a bright, plant-filled creative studio"
            }
          />
        </div>
      </section>
      <section className="ui-container-48">
        <div className="ui-row-center-2">
          <div className="ui-block-5">
            <div className="ui-eyebrow-blue">{"01"}</div>
            <h2 className="ui-section-title-9">
              {"Creative grounded in strategy"}
            </h2>
            <p className="ui-body-copy-muted-17">
              {
                "Before designing, we clarify what the communication needs to achieve, who it needs to reach and what the audience should understand or do."
              }
            </p>
          </div>
          <div className="ui-card-3">
            <img
              className="ui-image-cover"
              src={"/assets/creative-services/one-idea.jfif"}
              alt={
                "Team member arranging colourful sticky notes on a wall to plan a creative strategy"
              }
              loading={"lazy"}
            />
          </div>
        </div>
        <div className="ui-row-center-3">
          <div className="ui-block-5">
            <div className="ui-eyebrow-coral">{"02"}</div>
            <h2 className="ui-section-title-9">
              {"One idea across multiple formats"}
            </h2>
            <p className="ui-body-copy-muted-17">
              {
                "We develop key visuals and adapt them for the placements and formats in the approved brief. This can include social media assets, digital advertising, presentations, brochures, packaging and point-of-sale materials."
              }
            </p>
          </div>
          <div className="ui-card-3">
            <img
              className="ui-image-cover"
              src={"/assets/creative-services/consistency-without.jfif"}
              alt={
                "Brand stationery set showing one visual identity applied across several print formats"
              }
              loading={"lazy"}
            />
          </div>
        </div>
        <div className="ui-row-center-2">
          <div className="ui-block-5">
            <div className="ui-eyebrow-2">{"03"}</div>
            <h2 className="ui-section-title-9">
              {"Consistency without repetition"}
            </h2>
            <p className="ui-body-copy-muted-17">
              {
                "A strong campaign system allows assets to feel connected while giving each format the flexibility it needs. We use hierarchy, typography, imagery and colour to keep the work recognisably on-brand."
              }
            </p>
          </div>
          <div className="ui-card-3">
            <img
              className="ui-image-cover"
              src={"/assets/creative-services/consistency-without.jfif"}
              alt={
                "Circle of colour swatches representing a consistent brand colour palette"
              }
              loading={"lazy"}
            />
          </div>
        </div>
        <div className="ui-row-center-3">
          <div className="ui-block-5">
            <div className="ui-eyebrow-teal">{"04"}</div>
            <h2 className="ui-section-title-9">
              {" Production-ready deliverables"}
            </h2>
            <p className="ui-body-copy-muted-17">
              {
                "The final scope can include master artwork, format adaptations, editable templates and print- or platform-ready files."
              }
            </p>
          </div>
          <div className="ui-card-3">
            <img
              className="ui-image-cover"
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
