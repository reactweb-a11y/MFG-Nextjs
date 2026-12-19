import Link from "next/link";
import SelectedWork from "../../../../components/work/SelectedWork";
export const metadata = {
  title: "Content Marketing Agency | Strategy, Editorial & Thought Leadership",
  description:
    "Create useful, search-informed content that answers customer questions, builds trust and supports business growth with Mind Frame Global.",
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
              <span aria-current="page">{"Content Marketing"}</span>
            </nav>
            <div className="service-eyebrow">
              {"PERFORMANCE · CONTENT MARKETING"}
            </div>
            <h1 className="service-title">
              {"Give your audience something worth coming back "}
              <span>{"for."}</span>
            </h1>
          </div>
          <div>
            <p className="ui-body-copy-muted-18-2">
              {
                "Content marketing helps a business earn attention by being genuinely useful. Mind Frame develops content programmes that connect audience questions with business expertise and search intent. The work can include service-page content, articles, guides, case studies, thought leadership and supporting creative formats."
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
            className="creative-content-marketing-image"
            src={"/assets/creative-services/content-marketing-1.jpg"}
            alt={
              "Writer working on a laptop with notes and coffee, creating content"
            }
          />
        </div>
      </section>
      <section className="ui-container-48">
        <div className="ui-row-center-2">
          <div className="ui-block-5">
            <div className="ui-eyebrow-blue">{"01"}</div>
            <h2 className="ui-section-title-9">
              {"Start with audience questions"}
            </h2>
            <p className="ui-body-copy-muted-17">
              {
                "We identify the questions, concerns and decisions that shape the customer journey, then map them to relevant content themes."
              }
            </p>
          </div>
          <div className="ui-card-3">
            <img
              className="ui-image-cover"
              src={"/assets/creative-services/content-marketing-2.jpg"}
              alt={
                "People in discussion, researching audience questions and needs"
              }
              loading={"lazy"}
            />
          </div>
        </div>
        <div className="ui-row-center-3">
          <div className="ui-block-5">
            <div className="ui-eyebrow-coral">{"02"}</div>
            <h2 className="ui-section-title-9">
              {"Build an editorial architecture"}
            </h2>
            <p className="ui-body-copy-muted-17">
              {
                "Topics are organised around services, industries and customer needs so that each asset has a clear purpose and supports related pages."
              }
            </p>
          </div>
          <div className="ui-card-3">
            <img
              className="ui-image-cover"
              src={"/assets/creative-services/content-marketing-3.jpg"}
              alt={
                "Content planning board with sticky notes, organising an editorial structure"
              }
              loading={"lazy"}
            />
          </div>
        </div>
        <div className="ui-row-center-2">
          <div className="ui-block-5">
            <div className="ui-eyebrow-2">{"03"}</div>
            <h2 className="ui-section-title-9">
              {"Create credible, useful content"}
            </h2>
            <p className="ui-body-copy-muted-17">
              {
                "Content should be accurate, specific, well structured and supported by real expertise. We avoid generic articles created only to repeat keywords."
              }
            </p>
          </div>
          <div className="ui-card-3">
            <img
              className="ui-image-cover"
              src={"/assets/creative-services/content-marketing-4.jpg"}
              alt={
                "Person writing in a notebook, creating credible and useful content"
              }
              loading={"lazy"}
            />
          </div>
        </div>
        <div className="ui-row-center-3">
          <div className="ui-block-5">
            <div className="ui-eyebrow-teal">{"04"}</div>
            <h2 className="ui-section-title-9">
              {"Connect content to action"}
            </h2>
            <p className="ui-body-copy-muted-17">
              {
                "Internal links, relevant calls to action and useful next steps help readers move from learning to evaluating a solution."
              }
            </p>
          </div>
          <div className="ui-card-3">
            <img
              className="ui-image-cover"
              src={"/assets/creative-services/content-marketing-5.jpg"}
              alt={
                "Analytics on a laptop showing readers moving from content to action"
              }
              loading={"lazy"}
            />
          </div>
        </div>
      </section>
      <SelectedWork category="content-marketing" />
      <section className="service-faq">
        <div>
          <div className="service-section-label">03 — QUESTIONS</div>
          <h2>{"Content Marketing, answered."}</h2>
        </div>
        <div className="service-faq-list">
          <details name="service-faq">
            <summary>
              {"What does a content marketing strategy include?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "It can include audience research, topic architecture, editorial priorities, formats, distribution, internal linking and measurement."
              }
            </p>
          </details>
          <details name="service-faq">
            <summary>
              {"Does content marketing help SEO?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "Useful content can support organic discovery when it satisfies search intent and is part of a technically accessible, well-structured website."
              }
            </p>
          </details>
          <details name="service-faq">
            <summary>
              {"Can you create thought leadership content?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "Yes. Thought leadership can be developed from subject-matter expertise, interviews, original perspectives and approved company insights."
              }
            </p>
          </details>
        </div>
      </section>
      <nav aria-label="Related services" className="service-related">
        <div className="service-section-label">RELATED SERVICES</div>
        <div className="service-related-grid">
          <Link href="/creative/services/logo-design">
            <span>
              <small>{"CREATIVE"}</small>
              <strong>{"Logo Design"}</strong>
            </span>
            <span className="service-related-arrow" aria-hidden="true">
              →
            </span>
          </Link>
          <Link href="/creative/services/ui-ux-design">
            <span>
              <small>{"CREATIVE"}</small>
              <strong>{"UI / UX Design"}</strong>
            </span>
            <span className="service-related-arrow" aria-hidden="true">
              →
            </span>
          </Link>
          <Link href="/creative/services/creative-design">
            <span>
              <small>{"CREATIVE"}</small>
              <strong>{"Creative Design"}</strong>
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
                "Have expertise your audience needs to hear? Let's build a content programme around it."
              }
            </h2>
          </div>
          <Link href="/creative/contact">{"Talk to our team →"}</Link>
        </div>
      </section>
    </main>
  );
}
