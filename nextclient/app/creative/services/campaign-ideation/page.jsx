import Link from "next/link";
import SelectedWork from "../../../../components/work/SelectedWork";
export const metadata = {
  title: "Campaign Ideation & Creative Strategy | Mind Frame Global",
  description:
    "Develop campaign platforms that connect audience insight, a compelling idea and coordinated execution across channels.",
};
export default function Page() {
  return (
    <main>
      <section className="ui-section-divider">
        <div className="ui-container-hero-grid-40-2">
          <div>
            <nav aria-label="Breadcrumb" className="service-breadcrumb">
              <Link href="/creative">Creative Hub</Link>
              <span>/</span>
              <Link href="/creative/services">{"Services"}</Link>
              <span>/</span>
              <span aria-current="page">{"Campaign Ideation"}</span>
            </nav>
            <div className="service-eyebrow">
              {"BRANDING · CAMPAIGN IDEATION"}
            </div>
            <h1 className="service-title">
              {"One strong idea. Many meaningful ways to bring it to "}
              <span>{"life."}</span>
            </h1>
            <p className="ui-body-copy-muted-19">
              {
                "A campaign needs more than a collection of assets. It needs a central idea that gives the audience a reason to pay attention and gives every channel a consistent role. Mind Frame develops campaign concepts grounded in the brief, audience, brand and desired action."
              }
            </p>
            <div className="ui-row-wrap">
              <Link className="ui-button-accent" href={"/creative/contact"}>
                {"Talk to our team →"}
              </Link>
              <Link className="ui-button-outline" href={"/creative/work"}>
                {"See the work"}
              </Link>
            </div>
          </div>
          <div className="ui-block-4">
            <div className="ui-decoration-dark-66">
              <span className="ui-label-3">
                {"Start with the brief and the audience"}
              </span>
              <span className="ui-eyebrow">{"01"}</span>
            </div>
            <div className="ui-decoration-blue-66">
              <span className="ui-label-3">{"Find the organising idea"}</span>
              <span className="ui-eyebrow">{"02"}</span>
            </div>
            <div className="ui-decoration-coral-66">
              <span className="ui-label-3">{"Plan the campaign system"}</span>
              <span className="ui-eyebrow">{"03"}</span>
            </div>
            <div className="ui-decoration-yellow-66">
              <span className="ui-label-3">
                {"Move from idea to execution"}
              </span>
              <span className="ui-eyebrow">{"04"}</span>
            </div>
          </div>
        </div>
      </section>
      <section className="ui-section-white">
        <div className="ui-container-section-64">
          <div className="ui-eyebrow-blue">{"01 — HOW WE APPROACH IT"}</div>
          <h2 className="ui-section-title">
            {" From understanding to a result your teams can use."}
          </h2>
          <div className="ui-grid-5">
            <div className="ui-grid-adaptive-2">
              <div className="ui-row">
                <span className="ui-label-blue">{"01"}</span>
                <h3 className="ui-card-title-4">
                  {"Start with the brief and the audience"}
                </h3>
              </div>
              <div className="ui-body-copy-muted-16-5">
                {
                  "We clarify the business objective, audience, insight, message, timing, channel mix and practical constraints."
                }
              </div>
            </div>
            <div className="ui-grid-adaptive-2">
              <div className="ui-row">
                <span className="ui-label-coral">{"02"}</span>
                <h3 className="ui-card-title-4">
                  {"Find the organising idea"}
                </h3>
              </div>
              <div className="ui-body-copy-muted-16-5">
                {
                  "Creative exploration turns the insight into a campaign platform, central message, visual direction and tone that can travel across formats."
                }
              </div>
            </div>
            <div className="ui-grid-adaptive-2">
              <div className="ui-row">
                <span className="ui-label-4">{"03"}</span>
                <h3 className="ui-card-title-4">
                  {"Plan the campaign system"}
                </h3>
              </div>
              <div className="ui-body-copy-muted-16-5">
                {
                  "We map how the idea can work across digital advertising, social, video, print, outdoor, email, landing pages and other relevant touchpoints."
                }
              </div>
            </div>
            <div className="ui-grid-adaptive-2">
              <div className="ui-row">
                <span className="ui-label-teal">{"04"}</span>
                <h3 className="ui-card-title-4">
                  {"Move from idea to execution"}
                </h3>
              </div>
              <div className="ui-body-copy-muted-16-5">
                {
                  "The final concept can be supported by key visuals, sample executions, messaging, rollout recommendations and a production or activation plan."
                }
              </div>
            </div>
          </div>
        </div>
      </section>
      <SelectedWork category="campaign-ideation" />
      <section className="service-faq">
        <div>
          <div className="service-section-label">03 — QUESTIONS</div>
          <h2>{"Campaign Ideation, answered."}</h2>
        </div>
        <div className="service-faq-list">
          <details name="service-faq">
            <summary>
              {"What is a campaign platform?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "It is the central creative idea and message system that connects the different executions within a campaign."
              }
            </p>
          </details>
          <details name="service-faq">
            <summary>
              {"Do you create integrated campaigns?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "Yes. Campaign concepts can be developed for coordinated use across digital, social, video, print, outdoor and other agreed channels."
              }
            </p>
          </details>
          <details name="service-faq">
            <summary>
              {"Can you execute the campaign after ideation?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "Creative production, media activation and ongoing optimisation can be scoped as connected phases."
              }
            </p>
          </details>
        </div>
      </section>
      <nav aria-label="Related services" className="service-related">
        <div className="service-section-label">RELATED SERVICES</div>
        <div className="service-related-grid">
          <Link href="/creative/services/search-engine-marketing">
            <span>
              <small>{"PERFORMANCE"}</small>
              <strong>{"Search Engine Marketing"}</strong>
            </span>
            <span className="service-related-arrow" aria-hidden="true">
              →
            </span>
          </Link>
          <Link href="/creative/services/search-engine-optimization">
            <span>
              <small>{"PERFORMANCE"}</small>
              <strong>{"Search Engine Optimization"}</strong>
            </span>
            <span className="service-related-arrow" aria-hidden="true">
              →
            </span>
          </Link>
          <Link href="/creative/services/social-media-advertising">
            <span>
              <small>{"PERFORMANCE"}</small>
              <strong>{"Social Media Advertising"}</strong>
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
                "Have a launch, audience challenge or business goal? Let's find the campaign idea."
              }
            </h2>
          </div>
          <Link href="/creative/contact">{"Talk to our team →"}</Link>
        </div>
      </section>
    </main>
  );
}
