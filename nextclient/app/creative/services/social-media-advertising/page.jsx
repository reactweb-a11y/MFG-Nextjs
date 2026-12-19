import Link from "next/link";
import SelectedWork from "../../../../components/work/SelectedWork";
export const metadata = {
  title: "Social Media Advertising Agency | Paid Social Campaigns",
  description:
    "Plan paid social campaigns that combine audience strategy, creative testing and conversion measurement with Mind Frame Global.",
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
              <span aria-current="page">{"Social Media Advertising"}</span>
            </nav>
            <div className="service-eyebrow">
              {"PERFORMANCE · SOCIAL MEDIA ADVERTISING"}
            </div>
            <h1 className="service-title">
              {"Turn attention into a next "}
              <span>{"step."}</span>
            </h1>
            <p className="ui-body-copy-muted-19">
              {
                " Social platforms can help brands reach new audiences, build consideration and generate action. Effective paid social depends on the relationship between audience, creative, offer, placement and landing experience. Mind Frame plans campaigns around the outcome the business needs and uses structured testing to learn what resonates."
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
                {"Define the audience and objective"}
              </span>
              <span className="ui-eyebrow">{"01"}</span>
            </div>
            <div className="ui-decoration-blue-66">
              <span className="ui-label-3">
                {"Build a creative testing plan"}
              </span>
              <span className="ui-eyebrow">{"02"}</span>
            </div>
            <div className="ui-decoration-coral-66">
              <span className="ui-label-3">{"Choose relevant platforms"}</span>
              <span className="ui-eyebrow">{"03"}</span>
            </div>
            <div className="ui-decoration-yellow-66">
              <span className="ui-label-3">{"Optimise the full journey"}</span>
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
                  {"Define the audience and objective"}
                </h3>
              </div>
              <div className="ui-body-copy-muted-16-5">
                {
                  "We clarify whether the campaign is designed for awareness, consideration, traffic, leads, sales or another measurable action. "
                }
              </div>
            </div>
            <div className="ui-grid-adaptive-2">
              <div className="ui-row">
                <span className="ui-label-coral">{"02"}</span>
                <h3 className="ui-card-title-4">
                  {"Build a creative testing plan"}
                </h3>
              </div>
              <div className="ui-body-copy-muted-16-5">
                {
                  "Different messages, formats and visual approaches can be tested to understand what attracts the right audience and communicates the offer effectively."
                }
              </div>
            </div>
            <div className="ui-grid-adaptive-2">
              <div className="ui-row">
                <span className="ui-label-4">{"03"}</span>
                <h3 className="ui-card-title-4">
                  {"Choose relevant platforms"}
                </h3>
              </div>
              <div className="ui-body-copy-muted-16-5">
                {
                  "Depending on the audience and objective, campaigns may use Meta platforms, LinkedIn, TikTok or other suitable channels."
                }
              </div>
            </div>
            <div className="ui-grid-adaptive-2">
              <div className="ui-row">
                <span className="ui-label-teal">{"04"}</span>
                <h3 className="ui-card-title-4">
                  {"Optimise the full journey"}
                </h3>
              </div>
              <div className="ui-body-copy-muted-16-5">
                {
                  "We review delivery, frequency, creative performance, conversion tracking and the quality of actions generated, then recommend changes based on evidence."
                }
              </div>
            </div>
          </div>
        </div>
      </section>
      <SelectedWork category="social-media-advertising" />
      <section className="service-faq">
        <div>
          <div className="service-section-label">03 — QUESTIONS</div>
          <h2>{"Social Media Advertising, answered."}</h2>
        </div>
        <div className="service-faq-list">
          <details name="service-faq">
            <summary>
              {"Which social platforms can you advertise on?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "Platform selection depends on the audience, campaign objective, creative format and market. Common options include Meta, LinkedIn and TikTok."
              }
            </p>
          </details>
          <details name="service-faq">
            <summary>
              {"Do you create the ads as well as manage media?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "Creative development and campaign management can be combined or scoped separately."
              }
            </p>
          </details>
          <details name="service-faq">
            <summary>
              {"How do you measure paid social performance?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "Measurement can include reach, engagement, traffic, leads, purchases and downstream quality, depending on the campaign objective and tracking setup."
              }
            </p>
          </details>
        </div>
      </section>
      <nav aria-label="Related services" className="service-related">
        <div className="service-section-label">RELATED SERVICES</div>
        <div className="service-related-grid">
          <Link href="/creative/services/email-marketing">
            <span>
              <small>{"PERFORMANCE"}</small>
              <strong>{"Email Marketing"}</strong>
            </span>
            <span className="service-related-arrow" aria-hidden="true">
              →
            </span>
          </Link>
          <Link href="/creative/services/content-marketing">
            <span>
              <small>{"PERFORMANCE"}</small>
              <strong>{"Content Marketing"}</strong>
            </span>
            <span className="service-related-arrow" aria-hidden="true">
              →
            </span>
          </Link>
          <Link href="/creative/services/logo-design">
            <span>
              <small>{"CREATIVE"}</small>
              <strong>{"Logo Design"}</strong>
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
                "Need a paid social programme built around a business outcome? Let's plan it."
              }
            </h2>
          </div>
          <Link href="/creative/contact">{"Talk to our team →"}</Link>
        </div>
      </section>
    </main>
  );
}
