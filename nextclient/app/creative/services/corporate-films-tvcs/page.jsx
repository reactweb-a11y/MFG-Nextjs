import Link from "next/link";
import SelectedWork from "../../../../components/work/SelectedWork";
export const metadata = {
  title: "Corporate Films & TVC Production | Mind Frame Studios",
  description:
    "Develop corporate films, brand films and TV commercials with Mind Frame Studios—from concept and scripting through production and post-production.",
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
              <span aria-current="page">{"Corporate Films & TVCs"}</span>
            </nav>
            <div className="service-eyebrow service-eyebrow-dark">
              {"CREATIVE · CORPORATE FILMS & TVCS"}
            </div>
            <h1 className="service-title">
              {"Tell the story only your brand can "}
              <span>{"tell."}</span>
            </h1>
            <p className="ui-body-copy-muted-19-2">
              {
                " A corporate film or television commercial needs a clear purpose before the camera rolls. Mind Frame Studios brings concept development, scripting, production and post-production together to create films that communicate a brand, organisation, product or campaign idea with clarity and craft."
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
              className="ui-image-cover"
              src={"/assets/creative-services/corporate-film-hero.png"}
              alt={
                "Aerial 3D visualisation of a resort with a lake, cricket ground, tennis court and landscaped grounds"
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
            <h3 className="ui-card-title-5">{"Find the story"}</h3>
            <p className="ui-body-copy-muted">
              {
                "We begin with the communication objective, audience, key message and distribution plan. This shapes the creative concept, tone, length and production approach."
              }
            </p>
          </div>
          <div className="ui-stack-12">
            <span className="ui-eyebrow-muted">{"02"}</span>
            <h3 className="ui-card-title-5">{"Plan every frame"}</h3>
            <p className="ui-body-copy-muted">
              {
                "Pre-production can include scriptwriting, treatment, storyboard, casting, location planning, shot lists, production scheduling and approvals."
              }
            </p>
          </div>
          <div className="ui-stack-12-2">
            <span className="ui-eyebrow-muted">{"03"}</span>
            <h3 className="ui-card-title-5">{"Produce with purpose"}</h3>
            <p className="ui-body-copy-muted">
              {
                "Production is planned around the approved creative and practical requirements. The scope may include filming, direction, camera, lighting, sound, interviews, product shots and on-location coordination."
              }
            </p>
          </div>
          <div className="ui-stack-12-3">
            <span className="ui-eyebrow-muted">{"04"}</span>
            <h3 className="ui-card-title-5">{"Finish for every channel"}</h3>
            <p className="ui-body-copy-muted">
              {
                "Post-production can include editing, colour, sound design, graphics, subtitles, master films and agreed cutdowns for digital, broadcast, events or internal communication."
              }
            </p>
          </div>
        </div>
      </section>
      <SelectedWork category="corporate-films-tvcs" />
      <section className="service-faq">
        <div>
          <div className="service-section-label">03 — QUESTIONS</div>
          <h2>{"Corporate Films & TVCs, answered."}</h2>
        </div>
        <div className="service-faq-list">
          <details name="service-faq">
            <summary>
              {"What is the difference between a corporate film and a TVC?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "A corporate film typically explains an organisation, its people, capabilities or purpose. A TVC is usually a shorter advertising film built around a specific product, service or campaign message."
              }
            </p>
          </details>
          <details name="service-faq">
            <summary>
              {"Can you manage production from concept to final edit?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "Yes. Production scopes can cover concept, script, pre-production, filming and post-production, depending on the brief."
              }
            </p>
          </details>
          <details name="service-faq">
            <summary>
              {"Can one production create multiple edits?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "A production can be planned to generate different durations and formats. The required versions should be defined in the brief and production scope."
              }
            </p>
          </details>
        </div>
      </section>
      <nav aria-label="Related services" className="service-related">
        <div className="service-section-label">RELATED SERVICES</div>
        <div className="service-related-grid">
          <Link href="/creative/services/print-advertising">
            <span>
              <small>{"CREATIVE"}</small>
              <strong>{"Print Advertising"}</strong>
            </span>
            <span className="service-related-arrow" aria-hidden="true">
              →
            </span>
          </Link>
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
        </div>
      </nav>
      <section id="service-contact" className="service-cta">
        <div className="service-cta-inner">
          <div>
            <h2>
              {"Planning a film or commercial? Brief Mind Frame Studios."}
            </h2>
          </div>
          <Link href="/creative/contact">{"Talk to our team →"}</Link>
        </div>
      </section>
    </main>
  );
}
