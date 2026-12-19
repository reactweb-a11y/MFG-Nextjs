import Link from "next/link";
import SelectedWork from "../../../../components/work/SelectedWork";
export const metadata = {
  title: "Print & Outdoor Advertising Design | Mind Frame Global",
  description:
    "Create clear, high-impact print, outdoor and point-of-sale advertising with Mind Frame Global. Campaign thinking designed for real-world attention.",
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
              <span aria-current="page">{"Print Advertising"}</span>
            </nav>
            <div className="service-eyebrow">
              {"CREATIVE · PRINT ADVERTISING"}
            </div>
            <h1 className="service-title">
              {"Make the message land—in one "}
              <span>{"glance."}</span>
            </h1>
          </div>
          <div>
            <p className="ui-body-copy-muted-18-2">
              {
                "Print and outdoor advertising compete with movement, distance, time and distraction. The message has to be understood quickly and remembered. We develop print and out-of-home creative around the audience, placement, viewing conditions and campaign objective, keeping the idea clear and the brand recognisable."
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
            className="ui-image-cover-3"
            src={"/assets/creative-services/hoarding.jpg"}
            alt={
              "Large blank outdoor billboard ready for an advertising campaign"
            }
          />
        </div>
      </section>
      <section className="ui-container-48">
        <div className="ui-row-center-2">
          <div className="ui-block-5">
            <div className="ui-eyebrow-blue">{"01"}</div>
            <h2 className="ui-section-title-9">
              {"Design for the viewing context"}
            </h2>
            <p className="ui-body-copy-muted-17">
              {
                "A newspaper ad, roadside billboard, transit placement and in-store display each demand a different communication hierarchy. We consider format, viewing distance, dwell time and surrounding visual noise."
              }
            </p>
          </div>
          <div className="ui-card-3">
            <img
              className="ui-image-cover"
              src={"/assets/creative-services/hoarding-2.png"}
              alt={
                "Newspaper lying on a white table, representing print advertising placements"
              }
              loading={"lazy"}
            />
          </div>
        </div>
        <div className="ui-row-center-3">
          <div className="ui-block-5">
            <div className="ui-eyebrow-coral">{"02"}</div>
            <h2 className="ui-section-title-9">
              {"One campaign idea, adapted intelligently"}
            </h2>
            <p className="ui-body-copy-muted-17">
              {
                "We develop the core message and visual direction, then adapt it to approved sizes and placements while protecting consistency. "
              }
            </p>
          </div>
          <div className="ui-card-3">
            <img
              className="ui-image-cover"
              src={"/assets/creative-services/hoarding-3.jpg"}
              alt={
                "Branded print materials showing one design adapted across several formats"
              }
              loading={"lazy"}
            />
          </div>
        </div>
        <div className="ui-row-center-2">
          <div className="ui-block-5">
            <div className="ui-eyebrow-2">{"03"}</div>
            <h2 className="ui-section-title-9">
              {" Production-aware artwork"}
            </h2>
            <p className="ui-body-copy-muted-17">
              {
                "We consider dimensions, bleed, resolution, colour requirements, material and vendor specifications as part of final artwork preparation."
              }
            </p>
          </div>
          <div className="ui-card-3">
            <img
              className="ui-image-cover"
              src={"/assets/creative-services/hoarding-4.jpg"}
              alt={"Pantone colour wheel used to specify print colours"}
              loading={"lazy"}
            />
          </div>
        </div>
        <div className="ui-row-center-3">
          <div className="ui-block-5">
            <div className="ui-eyebrow-teal">{"04"}</div>
            <h2 className="ui-section-title-9">
              {"Connected to the wider campaign"}
            </h2>
            <p className="ui-body-copy-muted-17">
              {
                "Print and outdoor can reinforce digital campaigns, product launches, retail activity and local awareness when the message and timing are aligned."
              }
            </p>
          </div>
          <div className="ui-card-3">
            <img
              className="ui-image-cover"
              src={"/assets/creative-services/arjit.jpg"}
              alt={
                "Two colleagues planning how print and digital campaign activity connect"
              }
              loading={"lazy"}
            />
          </div>
        </div>
      </section>
      <section className="ui-container-section">
        <div className="ui-eyebrow-teal">{"DELIVERABLES"}</div>
        <h2 className="creative-print-advertising-section-title-2">
          {" Production-ready deliverables."}
        </h2>
        <p className="creative-print-advertising-paragraph-3">
          {
            "Every file leaves our studio checked, labelled and ready for your printer, media owner or installation vendor."
          }
        </p>
        <div className="creative-print-advertising-grid-2">
          <div className="creative-print-advertising-card-3">
            <div className="ui-eyebrow-blue-5">{"01"}</div>
            <div className="creative-print-advertising-text">
              {"Print-ready artwork"}
            </div>
            <div className="ui-body-copy-muted-15-5-2">
              {
                "Press-ready PDFs with correct bleed, crop marks, CMYK or Pantone colour and embedded fonts."
              }
            </div>
          </div>
          <div className="creative-print-advertising-card-3">
            <div className="creative-print-advertising-eyebrow-6">{"02"}</div>
            <div className="creative-print-advertising-text">
              {"Outdoor & large-format files"}
            </div>
            <div className="ui-body-copy-muted-15-5-2">
              {
                "Billboard, transit and hoarding artwork scaled to vendor dimensions with the right resolution for viewing distance."
              }
            </div>
          </div>
          <div className="creative-print-advertising-card-3">
            <div className="creative-print-advertising-eyebrow-7">{"03"}</div>
            <div className="creative-print-advertising-text">
              {"Multi-size adaptations"}
            </div>
            <div className="ui-body-copy-muted-15-5-2">
              {
                "One approved concept resized across every agreed placement, from press ads to in-store displays."
              }
            </div>
          </div>
          <div className="creative-print-advertising-card-3">
            <div className="creative-print-advertising-eyebrow-8">{"04"}</div>
            <div className="creative-print-advertising-text">
              {"Point-of-sale materials"}
            </div>
            <div className="ui-body-copy-muted-15-5-2">
              {
                "Standees, shelf talkers, posters and counter displays prepared to retailer and material specifications."
              }
            </div>
          </div>
          <div className="creative-print-advertising-card-3">
            <div className="ui-eyebrow-blue-5">{"05"}</div>
            <div className="creative-print-advertising-text">
              {"Specification sheet"}
            </div>
            <div className="ui-body-copy-muted-15-5-2">
              {
                "A clear spec for every file: sizes, colour values, materials, finishes and quantities, so nothing is guessed."
              }
            </div>
          </div>
          <div className="creative-print-advertising-card-3">
            <div className="creative-print-advertising-eyebrow-6">{"06"}</div>
            <div className="creative-print-advertising-text">
              {"Source files & vendor handoff"}
            </div>
            <div className="ui-body-copy-muted-15-5-2">
              {
                "Organised, editable source files and a vendor pack, with proofing support where scoped."
              }
            </div>
          </div>
        </div>
      </section>
      <SelectedWork category="print-advertising" />
      <section className="service-faq">
        <div>
          <div className="service-section-label">03 — QUESTIONS</div>
          <h2>{"Print Advertising, answered."}</h2>
        </div>
        <div className="service-faq-list">
          <details name="service-faq">
            <summary>
              {"Do you design outdoor advertising?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "Yes. Creative can include billboards, transit, retail displays and other out-of-home formats, subject to the campaign brief."
              }
            </p>
          </details>
          <details name="service-faq">
            <summary>
              {"Can you adapt digital campaign artwork for print?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "Yes, where the concept and assets are suitable. We adapt the layout and production files to the requirements of each placement."
              }
            </p>
          </details>
          <details name="service-faq">
            <summary>
              {"Do you manage printing and media placement?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "Printing, vendor coordination and media buying can be scoped separately and confirmed according to project requirements."
              }
            </p>
          </details>
        </div>
      </section>
      <nav aria-label="Related services" className="service-related">
        <div className="service-section-label">RELATED SERVICES</div>
        <div className="service-related-grid">
          <Link href="/creative/services/brand-strategy">
            <span>
              <small>{"BRANDING"}</small>
              <strong>{"Brand Strategy"}</strong>
            </span>
            <span className="service-related-arrow" aria-hidden="true">
              →
            </span>
          </Link>
          <Link href="/creative/services/brand-identity">
            <span>
              <small>{"BRANDING"}</small>
              <strong>{"Brand Identity"}</strong>
            </span>
            <span className="service-related-arrow" aria-hidden="true">
              →
            </span>
          </Link>
          <Link href="/creative/services/brand-guidelines">
            <span>
              <small>{"BRANDING"}</small>
              <strong>{"Brand Guidelines"}</strong>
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
                "Have a campaign that needs to stand out in the physical world? Let's plan the creative."
              }
            </h2>
          </div>
          <Link href="/creative/contact">{"Talk to our team →"}</Link>
        </div>
      </section>
    </main>
  );
}
