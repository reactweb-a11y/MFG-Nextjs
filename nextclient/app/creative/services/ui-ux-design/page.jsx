import Link from "next/link";
import SelectedWork from "../../../../components/work/SelectedWork";
export const metadata = {
  title: "UI/UX Design Agency | User-Centred Digital Experiences | Mind Frame",
  description:
    "Design clearer digital experiences with Mind Frame Global. We bring user needs, business goals and interface design together across websites, apps and digital products.",
};
export default function Page() {
  return (
    <main>
      <section className="ui-section-dark-2">
        <div className="ui-decoration-6"></div>
        <div className="ui-container-hero-grid-40-3">
          <div>
            <nav
              aria-label="Breadcrumb"
              className="service-breadcrumb service-breadcrumb-dark"
            >
              <Link href="/creative">Creative Hub</Link>
              <span>/</span>
              <Link href="/creative/services">{"Services"}</Link>
              <span>/</span>
              <span aria-current="page">{"UI / UX Design"}</span>
            </nav>
            <div className="service-eyebrow service-eyebrow-dark">
              {"CREATIVE · UI / UX DESIGN"}
            </div>
            <h1 className="service-title">
              {"Make every interaction feel clear, considered and "}
              <span>{"useful."}</span>
            </h1>
            <p className="ui-body-copy-muted-19-2">
              {
                " Good digital experiences help people understand what to do next. Mind Frame's UI/UX design approach connects user needs with business objectives, creating interfaces that are intuitive, accessible and purposeful. We consider the complete journey—from first impression to the action a visitor or customer needs to complete."
              }
            </p>
            <div className="ui-row-wrap">
              <Link className="ui-button-accent" href={"/creative/contact"}>
                {"Talk to our team →"}
              </Link>
              <Link className="ui-button-outline-2" href={"/creative/work"}>
                {"See the work"}
              </Link>
            </div>
          </div>
          <div className="ui-card-5">
            <img
              className="creative-ui-ux-design-image"
              src={"/assets/creative-services/My Jmart PC.jfif"}
              alt={
                "My Jmart grocery e-commerce website UI design shown on desktop, laptop and tablet screens"
              }
            />
          </div>
        </div>
      </section>
      <section className="ui-container-section">
        <div className="ui-eyebrow-blue">{"01 — WHAT WE DO"}</div>
        <h2 className="ui-section-title">{" How the work comes together."}</h2>
        <div className="ui-grid-adaptive">
          <div className="ui-stack">
            <span className="ui-eyebrow-muted">{"01"}</span>
            <h3 className="ui-card-title-5">{"Start with the user journey"}</h3>
            <p className="ui-body-copy-muted">
              {
                "We examine the audience, context, tasks and friction points that shape the experience. Where appropriate, this includes stakeholder interviews, journey mapping, content structure and review of existing analytics or user feedback."
              }
            </p>
          </div>
          <div className="ui-stack-12">
            <span className="ui-eyebrow-muted">{"02"}</span>
            <h3 className="ui-card-title-5">{"Structure before surface"}</h3>
            <p className="ui-body-copy-muted">
              {
                "We organise information, define navigation and map key flows before moving into interface design. Wireframes and prototypes help teams review the experience early and align on functionality."
              }
            </p>
          </div>
          <div className="ui-stack-12-2">
            <span className="ui-eyebrow-muted">{"03"}</span>
            <h3 className="ui-card-title-5">
              {"Interfaces built for real use"}
            </h3>
            <p className="ui-body-copy-muted">
              {
                "Visual design brings hierarchy, consistency and brand character to the product. We consider responsive behaviour, interaction states, readability and accessibility as part of the design process."
              }
            </p>
          </div>
          <div className="ui-stack-12-3">
            <span className="ui-eyebrow-muted">{"04"}</span>
            <h3 className="ui-card-title-5">
              {"Design handover and collaboration "}
            </h3>
            <p className="ui-body-copy-muted">
              {
                "The final scope can include user flows, wireframes, high-fidelity screens, clickable prototypes and design specifications for development teams. "
              }
            </p>
          </div>
        </div>
      </section>
      <SelectedWork category="ui-ux-design" />
      <section className="service-faq">
        <div>
          <div className="service-section-label">03 — QUESTIONS</div>
          <h2>{"UI / UX Design, answered."}</h2>
        </div>
        <div className="service-faq-list">
          <details name="service-faq">
            <summary>
              {"What is the difference between UI and UX?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "UX focuses on the overall experience and how people complete tasks. UI focuses on the interface elements and visual system people interact with."
              }
            </p>
          </details>
          <details name="service-faq">
            <summary>
              {"Do you design both websites and mobile apps?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "Yes. The design scope can cover responsive websites, web applications and mobile app experiences."
              }
            </p>
          </details>
          <details name="service-faq">
            <summary>
              {"Can you improve an existing website or app?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "Yes. We can review the current experience, identify usability issues and recommend a prioritised redesign."
              }
            </p>
          </details>
        </div>
      </section>
      <nav aria-label="Related services" className="service-related">
        <div className="service-section-label">RELATED SERVICES</div>
        <div className="service-related-grid">
          <Link href="/creative/services/creative-design">
            <span>
              <small>{"CREATIVE"}</small>
              <strong>{"Creative Design"}</strong>
            </span>
            <span className="service-related-arrow" aria-hidden="true">
              →
            </span>
          </Link>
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
        </div>
      </nav>
      <section id="service-contact" className="service-cta">
        <div className="service-cta-inner">
          <div>
            <h2>
              {
                "Planning a website, app or product redesign? Let's map the experience before we build it."
              }
            </h2>
          </div>
          <Link href="/creative/contact">{"Talk to our team →"}</Link>
        </div>
      </section>
    </main>
  );
}
