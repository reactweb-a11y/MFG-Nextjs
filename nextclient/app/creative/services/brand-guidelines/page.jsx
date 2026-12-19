import Link from "next/link";
import SelectedWork from "../../../../components/work/SelectedWork";
export const metadata = {
  title: "Brand Guidelines & Brand Standards | Mind Frame Global",
  description:
    "Give your teams a practical brand rulebook. Mind Frame Global develops usable brand guidelines for consistent visual and verbal communication.",
};
export default function Page() {
  return (
    <main>
      <section
        style={{
          background: "#0A1626",
          color: "#fff",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.045) 1px,transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage:
              "radial-gradient(ellipse at 75% 40%,#000 15%,transparent 70%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at 75% 40%,#000 15%,transparent 70%)",
          }}
        ></div>
        <div
          style={{
            position: "relative",
            maxWidth: "1320px",
            margin: "0 auto",
            width: "100%",
            padding:
              "clamp(40px,6vw,64px) clamp(18px,4vw,32px) clamp(64px,8vw,96px)",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,480px),1fr))",
            gap: "56px",
            alignItems: "center",
          }}
        >
          <div>
            <nav
              aria-label="Breadcrumb"
              className="service-breadcrumb service-breadcrumb-dark"
            >
              <Link href="/creative">Creative Hub</Link>
              <span>/</span>
              <Link href="/creative/services">{"Services"}</Link>
              <span>/</span>
              <span aria-current="page">{"Brand Guidelines"}</span>
            </nav>
            <div className="service-eyebrow service-eyebrow-dark">
              {"BRANDING · BRAND GUIDELINES"}
            </div>
            <h1 className="service-title">
              {"Consistency is designed—not left to "}
              <span>{"chance."}</span>
            </h1>
            <p
              style={{
                fontSize: "19px",
                lineHeight: 1.6,
                color: "rgba(255,255,255,.75)",
                maxWidth: "580px",
                margin: "24px 0 0",
                textWrap: "pretty",
              }}
            >
              {
                " Brand guidelines turn an identity into a system people can use. They help employees, agencies, vendors and partners apply the brand consistently without relying on guesswork. Mind Frame creates practical guidance that explains the rules, shows them in context and supports day-to-day brand use."
              }
            </p>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "12px",
                marginTop: "36px",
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
                  border: "1.5px solid rgba(255,255,255,.25)",
                  color: "#fff",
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
          <div
            style={{
              position: "relative",
              overflow: "hidden",
              aspectRatio: "4/5",
              maxHeight: "560px",
              width: "100%",
              borderRadius: "18px",
              background: "#13233A",
              border: "1px solid rgba(255,255,255,.1)",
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
              src={"/assets/creative-services/consistency-designed.jfif"}
              alt={
                "Brand colour swatches and design materials representing brand guidelines"
              }
              loading={"lazy"}
            />
          </div>
        </div>
      </section>
      <section
        style={{
          maxWidth: "1320px",
          margin: "0 auto",
          width: "100%",
          padding: "clamp(64px,8vw,104px) clamp(18px,4vw,32px) 0",
        }}
      >
        <div
          style={{
            font: "500 12.5px 'IBM Plex Mono'",
            letterSpacing: ".08em",
            color: "#0D5BD7",
          }}
        >
          {"01 — WHAT WE DO"}
        </div>
        <h2
          style={{
            font: "800 clamp(32px,3.6vw,52px)/1.05 'Outfit'",
            letterSpacing: "-.035em",
            margin: "14px 0 0",
            maxWidth: "820px",
            textWrap: "balance",
            color: "inherit",
          }}
        >
          {" How the work comes together."}
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,300px),1fr))",
            gap: "18px",
            marginTop: "40px",
          }}
        >
          <div
            style={{
              background: "#fff",
              border: "1px solid #E1DDD3",
              borderRadius: "16px",
              padding: "28px",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              boxShadow: "inset 0 4px 0 #0D5BD7",
            }}
          >
            <span
              style={{ font: "500 12px 'IBM Plex Mono'", color: "#5B6675" }}
            >
              {"01"}
            </span>
            <h3
              style={{
                font: "700 22px/1.2 'Outfit'",
                letterSpacing: "-.015em",
                margin: 0,
              }}
            >
              {"Document the brand system"}
            </h3>
            <p
              style={{
                fontSize: "16px",
                lineHeight: 1.6,
                color: "#4A5565",
                margin: 0,
              }}
            >
              {
                "Guidelines can cover logo versions, clear space, minimum sizes, colour values, typography, imagery, graphic elements, layout and tone of voice."
              }
            </p>
          </div>
          <div
            style={{
              background: "#fff",
              border: "1px solid #E1DDD3",
              borderRadius: "16px",
              padding: "28px",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              boxShadow: "inset 0 4px 0 #FF5A4D",
            }}
          >
            <span
              style={{ font: "500 12px 'IBM Plex Mono'", color: "#5B6675" }}
            >
              {"02"}
            </span>
            <h3
              style={{
                font: "700 22px/1.2 'Outfit'",
                letterSpacing: "-.015em",
                margin: 0,
              }}
            >
              {"Show the rules in context"}
            </h3>
            <p
              style={{
                fontSize: "16px",
                lineHeight: 1.6,
                color: "#4A5565",
                margin: 0,
              }}
            >
              {
                "Examples help teams understand how the identity works across presentations, social media, digital experiences, stationery, advertising and other relevant applications."
              }
            </p>
          </div>
          <div
            style={{
              background: "#fff",
              border: "1px solid #E1DDD3",
              borderRadius: "16px",
              padding: "28px",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              boxShadow: "inset 0 4px 0 #FFC400",
            }}
          >
            <span
              style={{ font: "500 12px 'IBM Plex Mono'", color: "#5B6675" }}
            >
              {"03"}
            </span>
            <h3
              style={{
                font: "700 22px/1.2 'Outfit'",
                letterSpacing: "-.015em",
                margin: 0,
              }}
            >
              {"Make the guidelines usable"}
            </h3>
            <p
              style={{
                fontSize: "16px",
                lineHeight: 1.6,
                color: "#4A5565",
                margin: 0,
              }}
            >
              {
                "We structure the document around the people who need it. Clear examples, do-and-don't guidance and organised assets make the system easier to adopt. "
              }
            </p>
          </div>
          <div
            style={{
              background: "#fff",
              border: "1px solid #E1DDD3",
              borderRadius: "16px",
              padding: "28px",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              boxShadow: "inset 0 4px 0 #00BFA6",
            }}
          >
            <span
              style={{ font: "500 12px 'IBM Plex Mono'", color: "#5B6675" }}
            >
              {"04"}
            </span>
            <h3
              style={{
                font: "700 22px/1.2 'Outfit'",
                letterSpacing: "-.015em",
                margin: 0,
              }}
            >
              {"Support consistent growth"}
            </h3>
            <p
              style={{
                fontSize: "16px",
                lineHeight: 1.6,
                color: "#4A5565",
                margin: 0,
              }}
            >
              {
                "As the business expands into new channels, markets or product lines, a clear brand system helps protect recognition while allowing controlled flexibility."
              }
            </p>
          </div>
        </div>
      </section>
      <SelectedWork category="brand-guidelines" />
      <section className="service-faq">
        <div>
          <div className="service-section-label">03 — QUESTIONS</div>
          <h2>{"Brand Guidelines, answered."}</h2>
        </div>
        <div className="service-faq-list">
          <details name="service-faq">
            <summary>
              {"What should brand guidelines include?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "At minimum, they commonly document logo use, colours, typography, imagery and tone of voice. More comprehensive guides include templates and application examples."
              }
            </p>
          </details>
          <details name="service-faq">
            <summary>
              {"Can you create guidelines for an existing logo?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "Yes. We can document an existing identity system and identify areas where rules or assets need clarification."
              }
            </p>
          </details>
          <details name="service-faq">
            <summary>
              {"Can guidelines include templates?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "Yes. Presentation, social, document and other templates can be included when defined in the project scope."
              }
            </p>
          </details>
        </div>
      </section>
      <nav aria-label="Related services" className="service-related">
        <div className="service-section-label">RELATED SERVICES</div>
        <div className="service-related-grid">
          <Link href="/creative/services/brand-architecture">
            <span>
              <small>{"BRANDING"}</small>
              <strong>{"Brand Architecture"}</strong>
            </span>
            <span className="service-related-arrow" aria-hidden="true">
              →
            </span>
          </Link>
          <Link href="/creative/services/campaign-ideation">
            <span>
              <small>{"BRANDING"}</small>
              <strong>{"Campaign Ideation"}</strong>
            </span>
            <span className="service-related-arrow" aria-hidden="true">
              →
            </span>
          </Link>
          <Link href="/creative/services/search-engine-marketing">
            <span>
              <small>{"PERFORMANCE"}</small>
              <strong>{"Search Engine Marketing"}</strong>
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
                "Need your brand applied consistently across teams and channels? Let's organise the system."
              }
            </h2>
          </div>
          <Link href="/creative/contact">{"Talk to our team →"}</Link>
        </div>
      </section>
    </main>
  );
}
