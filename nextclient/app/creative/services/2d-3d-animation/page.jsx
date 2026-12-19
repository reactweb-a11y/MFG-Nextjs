import Link from "next/link";
import SelectedWork from "../../../../components/work/SelectedWork";
export const metadata = {
  title: "2D & 3D Animation Studio | Motion & Explainer Content | Mind Frame",
  description:
    "Explain products, processes and ideas through 2D animation, 3D visualisation and motion graphics from Mind Frame Studios.",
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
              <span aria-current="page">{"2D / 3D Animation"}</span>
            </nav>
            <div className="service-eyebrow">
              {"CREATIVE · 2D / 3D ANIMATION"}
            </div>
            <h1 className="service-title">
              {"Give complex ideas a simpler way to "}
              <span>{"move."}</span>
            </h1>
            <p className="ui-body-copy-muted-19">
              {
                " Animation can make a process easier to understand, bring an abstract idea to life or show a product in a way that static imagery cannot. Mind Frame develops animation and motion content around the story, audience and intended use—whether the requirement is an explainer, product visualisation, campaign asset or brand film element."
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
                {"Choose the right visual language"}
              </span>
              <span className="ui-eyebrow">{"01"}</span>
            </div>
            <div className="ui-decoration-blue-66">
              <span className="ui-label-3">
                {"From script and storyboard to motion"}
              </span>
              <span className="ui-eyebrow">{"02"}</span>
            </div>
            <div className="ui-decoration-coral-66">
              <span className="ui-label-3">
                {"Designed for the destination"}
              </span>
              <span className="ui-eyebrow">{"03"}</span>
            </div>
            <div className="ui-decoration-yellow-66">
              <span className="ui-label-3">
                {"Make the message easy to follow"}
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
                  {"Choose the right visual language"}
                </h3>
              </div>
              <div className="ui-body-copy-muted-16-5">
                {
                  "We define the communication objective and select an approach suited to the subject: 2D illustration, motion graphics, 3D modelling, product visualisation or a combination."
                }
              </div>
            </div>
            <div className="ui-grid-adaptive-2">
              <div className="ui-row">
                <span className="ui-label-coral">{"02"}</span>
                <h3 className="ui-card-title-4">
                  {"From script and storyboard to motion"}
                </h3>
              </div>
              <div className="ui-body-copy-muted-16-5">
                {
                  "The process can include concept development, script, visual references, storyboard, style frames, animation, sound and final edits. Review points are agreed before production begins."
                }
              </div>
            </div>
            <div className="ui-grid-adaptive-2">
              <div className="ui-row">
                <span className="ui-label-4">{"03"}</span>
                <h3 className="ui-card-title-4">
                  {"Designed for the destination"}
                </h3>
              </div>
              <div className="ui-body-copy-muted-16-5">
                {
                  "We plan aspect ratios, duration, captions and cutdowns around the intended placements, such as websites, presentations, events, social channels or paid campaigns."
                }
              </div>
            </div>
            <div className="ui-grid-adaptive-2">
              <div className="ui-row">
                <span className="ui-label-teal">{"04"}</span>
                <h3 className="ui-card-title-4">
                  {"Make the message easy to follow"}
                </h3>
              </div>
              <div className="ui-body-copy-muted-16-5">
                {
                  "The strongest animation is not simply movement on screen. It gives the viewer a clear sequence, a useful takeaway and a reason to keep watching."
                }
              </div>
            </div>
          </div>
        </div>
      </section>
      <SelectedWork category="2d-3d-animation" />
      <section className="service-faq">
        <div>
          <div className="service-section-label">03 — QUESTIONS</div>
          <h2>{"2D / 3D Animation, answered."}</h2>
        </div>
        <div className="service-faq-list">
          <details name="service-faq">
            <summary>
              {"When should a business use animation?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "Animation can help explain complex services, demonstrate product features, visualise concepts that are difficult to film or create campaign content with a distinctive visual style."
              }
            </p>
          </details>
          <details name="service-faq">
            <summary>
              {"Do you create both 2D and 3D animation?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "Yes. The appropriate technique depends on the subject, creative direction, production requirements and budget."
              }
            </p>
          </details>
          <details name="service-faq">
            <summary>
              {"Can animation be adapted for social media?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "Yes. Deliverables can include platform-specific edits, aspect ratios, captions and shorter cutdowns when included in the production scope."
              }
            </p>
          </details>
        </div>
      </section>
      <nav aria-label="Related services" className="service-related">
        <div className="service-section-label">RELATED SERVICES</div>
        <div className="service-related-grid">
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
          <Link href="/creative/services/brand-strategy">
            <span>
              <small>{"BRANDING"}</small>
              <strong>{"Brand Strategy"}</strong>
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
                "Have an idea that needs to be seen to be understood? Let's develop the animation brief."
              }
            </h2>
          </div>
          <Link href="/creative/contact">{"Talk to our team →"}</Link>
        </div>
      </section>
    </main>
  );
}
