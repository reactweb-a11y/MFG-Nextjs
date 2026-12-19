import Link from "next/link";
import SelectedWork from "../../../../components/work/SelectedWork";
export const metadata = {
  title: "Brand Identity Design Agency | Visual & Verbal Identity",
  description:
    "Build a coherent brand identity with Mind Frame Global. We translate positioning into visual and verbal systems for consistent customer experiences.",
};
export default function Page() {
  return (
    <main>
      <section style={{ borderBottom: "1px solid #E4E1D9" }}>
        <div
          style={{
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
            <nav aria-label="Breadcrumb" className="service-breadcrumb">
              <Link href="/creative">Creative Hub</Link>
              <span>/</span>
              <Link href="/creative/services">{"Services"}</Link>
              <span>/</span>
              <span aria-current="page">{"Brand Identity"}</span>
            </nav>
            <div className="service-eyebrow">{"BRANDING · BRAND IDENTITY"}</div>
            <h1 className="service-title">
              {"Turn your brand strategy into an identity people "}
              <span>{"recognise."}</span>
            </h1>
            <p
              style={{
                fontSize: "19px",
                lineHeight: 1.6,
                color: "#4A5565",
                maxWidth: "580px",
                margin: "24px 0 0",
                textWrap: "pretty",
              }}
            >
              {
                " Brand identity is how a business becomes recognisable across the moments that matter. Mind Frame develops visual and verbal identity systems that express the brand's positioning and personality while giving teams a consistent way to communicate. The identity is designed to work across the real environments where customers encounter the business."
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
          <div
            style={{
              position: "relative",
              height: "420px",
              maxWidth: "520px",
              width: "100%",
              justifySelf: "center",
            }}
          >
            <div
              style={{
                position: "absolute",
                left: "0%",
                top: "0%",
                width: "66%",
                height: "38%",
                borderRadius: "18px",
                background: "#0A1626",
                color: "#fff",
                padding: "18px 20px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "8px",
                boxShadow: "0 24px 50px rgba(10,22,38,.18)",
              }}
            >
              <span
                style={{
                  font: "700 17px/1.25 'Outfit'",
                  display: "block",
                  paddingRight: "8px",
                  fontFamily: "'Outfit'",
                }}
              >
                {"Translate strategy into expression"}
              </span>
              <span
                style={{
                  font: "500 11px 'IBM Plex Mono'",
                  letterSpacing: ".08em",
                  opacity: 0.75,
                }}
              >
                {"01"}
              </span>
            </div>
            <div
              style={{
                position: "absolute",
                left: "9%",
                top: "17%",
                width: "66%",
                height: "38%",
                borderRadius: "18px",
                background: "#0D5BD7",
                color: "#fff",
                padding: "18px 20px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "8px",
                boxShadow: "0 24px 50px rgba(10,22,38,.18)",
              }}
            >
              <span
                style={{
                  font: "700 17px/1.25 'Outfit'",
                  display: "block",
                  paddingRight: "8px",
                  fontFamily: "'Outfit'",
                }}
              >
                {"Build the identity system"}
              </span>
              <span
                style={{
                  font: "500 11px 'IBM Plex Mono'",
                  letterSpacing: ".08em",
                  opacity: 0.75,
                }}
              >
                {"02"}
              </span>
            </div>
            <div
              style={{
                position: "absolute",
                left: "18%",
                top: "34%",
                width: "66%",
                height: "38%",
                borderRadius: "18px",
                background: "#FF5A4D",
                color: "#fff",
                padding: "18px 20px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "8px",
                boxShadow: "0 24px 50px rgba(10,22,38,.18)",
              }}
            >
              <span
                style={{
                  font: "700 17px/1.25 'Outfit'",
                  display: "block",
                  paddingRight: "8px",
                  fontFamily: "'Outfit'",
                }}
              >
                {"Test across real touchpoints"}
              </span>
              <span
                style={{
                  font: "500 11px 'IBM Plex Mono'",
                  letterSpacing: ".08em",
                  opacity: 0.75,
                }}
              >
                {"03"}
              </span>
            </div>
            <div
              style={{
                position: "absolute",
                left: "27%",
                top: "51%",
                width: "66%",
                height: "38%",
                borderRadius: "18px",
                background: "#FFC400",
                color: "#0B1220",
                padding: "18px 20px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "8px",
                boxShadow: "0 24px 50px rgba(10,22,38,.18)",
              }}
            >
              <span
                style={{
                  font: "700 17px/1.25 'Outfit'",
                  display: "block",
                  paddingRight: "8px",
                  fontFamily: "'Outfit'",
                }}
              >
                {"Prepare teams to use it"}
              </span>
              <span
                style={{
                  font: "500 11px 'IBM Plex Mono'",
                  letterSpacing: ".08em",
                  opacity: 0.75,
                }}
              >
                {"04"}
              </span>
            </div>
          </div>
        </div>
      </section>
      <section
        style={{ background: "#fff", borderBottom: "1px solid #E4E1D9" }}
      >
        <div
          style={{
            maxWidth: "1320px",
            margin: "0 auto",
            width: "100%",
            padding: "clamp(64px,8vw,104px) clamp(18px,4vw,32px)",
          }}
        >
          <div
            style={{
              font: "500 12.5px 'IBM Plex Mono'",
              letterSpacing: ".08em",
              color: "#0D5BD7",
            }}
          >
            {"01 — HOW WE APPROACH IT"}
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
            {" From understanding to a result your teams can use."}
          </h2>
          <div
            style={{
              display: "grid",
              marginTop: "44px",
              borderTop: "2px solid #0A1626",
            }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit,minmax(min(100%,320px),1fr))",
                gap: "12px 48px",
                padding: "30px 0",
                borderBottom: "1px solid #E4E1D9",
                alignItems: "baseline",
              }}
            >
              <div
                style={{ display: "flex", gap: "20px", alignItems: "baseline" }}
              >
                <span
                  style={{
                    font: "800 clamp(38px,4vw,54px)/1 'Outfit'",
                    color: "#0D5BD7",
                    letterSpacing: "-.04em",
                  }}
                >
                  {"01"}
                </span>
                <h3
                  style={{
                    font: "700 clamp(21px,2.1vw,27px)/1.2 'Outfit'",
                    letterSpacing: "-.02em",
                    margin: 0,
                  }}
                >
                  {"Translate strategy into expression"}
                </h3>
              </div>
              <div
                style={{
                  fontSize: "16.5px",
                  lineHeight: 1.6,
                  color: "#4A5565",
                  maxWidth: "640px",
                }}
              >
                {
                  "We use the brand's positioning, audience and personality to establish the creative direction, visual language and verbal principles."
                }
              </div>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit,minmax(min(100%,320px),1fr))",
                gap: "12px 48px",
                padding: "30px 0",
                borderBottom: "1px solid #E4E1D9",
                alignItems: "baseline",
              }}
            >
              <div
                style={{ display: "flex", gap: "20px", alignItems: "baseline" }}
              >
                <span
                  style={{
                    font: "800 clamp(38px,4vw,54px)/1 'Outfit'",
                    color: "#FF5A4D",
                    letterSpacing: "-.04em",
                  }}
                >
                  {"02"}
                </span>
                <h3
                  style={{
                    font: "700 clamp(21px,2.1vw,27px)/1.2 'Outfit'",
                    letterSpacing: "-.02em",
                    margin: 0,
                  }}
                >
                  {"Build the identity system"}
                </h3>
              </div>
              <div
                style={{
                  fontSize: "16.5px",
                  lineHeight: 1.6,
                  color: "#4A5565",
                  maxWidth: "640px",
                }}
              >
                {
                  "Depending on the brief, the system can include logo, colour palette, typography, graphic devices, imagery direction, iconography, layout principles and tone of voice."
                }
              </div>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit,minmax(min(100%,320px),1fr))",
                gap: "12px 48px",
                padding: "30px 0",
                borderBottom: "1px solid #E4E1D9",
                alignItems: "baseline",
              }}
            >
              <div
                style={{ display: "flex", gap: "20px", alignItems: "baseline" }}
              >
                <span
                  style={{
                    font: "800 clamp(38px,4vw,54px)/1 'Outfit'",
                    color: "#E0A800",
                    letterSpacing: "-.04em",
                  }}
                >
                  {"03"}
                </span>
                <h3
                  style={{
                    font: "700 clamp(21px,2.1vw,27px)/1.2 'Outfit'",
                    letterSpacing: "-.02em",
                    margin: 0,
                  }}
                >
                  {"Test across real touchpoints"}
                </h3>
              </div>
              <div
                style={{
                  fontSize: "16.5px",
                  lineHeight: 1.6,
                  color: "#4A5565",
                  maxWidth: "640px",
                }}
              >
                {
                  "We explore how the identity works across digital channels, presentations, social media, packaging, signage and other relevant applications."
                }
              </div>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit,minmax(min(100%,320px),1fr))",
                gap: "12px 48px",
                padding: "30px 0",
                borderBottom: "1px solid #E4E1D9",
                alignItems: "baseline",
              }}
            >
              <div
                style={{ display: "flex", gap: "20px", alignItems: "baseline" }}
              >
                <span
                  style={{
                    font: "800 clamp(38px,4vw,54px)/1 'Outfit'",
                    color: "#00BFA6",
                    letterSpacing: "-.04em",
                  }}
                >
                  {"04"}
                </span>
                <h3
                  style={{
                    font: "700 clamp(21px,2.1vw,27px)/1.2 'Outfit'",
                    letterSpacing: "-.02em",
                    margin: 0,
                  }}
                >
                  {"Prepare teams to use it"}
                </h3>
              </div>
              <div
                style={{
                  fontSize: "16.5px",
                  lineHeight: 1.6,
                  color: "#4A5565",
                  maxWidth: "640px",
                }}
              >
                {
                  "The final handover can include master assets, templates and practical guidance to help internal teams and partners apply the identity consistently."
                }
              </div>
            </div>
          </div>
        </div>
      </section>
      <SelectedWork category="brand-identity" />
      <section className="service-faq">
        <div>
          <div className="service-section-label">03 — QUESTIONS</div>
          <h2>{"Brand Identity, answered."}</h2>
        </div>
        <div className="service-faq-list">
          <details name="service-faq">
            <summary>
              {"What is included in a brand identity project?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "The scope may include logo, colours, typography, graphic elements, imagery direction, tone of voice and selected applications, based on the agreed brief."
              }
            </p>
          </details>
          <details name="service-faq">
            <summary>
              {"Can you refresh an existing identity?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "Yes. We can evolve an existing identity while retaining valuable recognition, or develop a more substantial rebrand when the business needs a new direction."
              }
            </p>
          </details>
          <details name="service-faq">
            <summary>
              {"Do you provide brand guidelines?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "Guidelines can be included to explain how the identity should be applied across key channels and materials."
              }
            </p>
          </details>
        </div>
      </section>
      <nav aria-label="Related services" className="service-related">
        <div className="service-section-label">RELATED SERVICES</div>
        <div className="service-related-grid">
          <Link href="/creative/services/brand-guidelines">
            <span>
              <small>{"BRANDING"}</small>
              <strong>{"Brand Guidelines"}</strong>
            </span>
            <span className="service-related-arrow" aria-hidden="true">
              →
            </span>
          </Link>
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
        </div>
      </nav>
      <section id="service-contact" className="service-cta">
        <div className="service-cta-inner">
          <div>
            <h2>
              {
                "Ready for an identity that reflects where your business is going? Let's build it."
              }
            </h2>
          </div>
          <Link href="/creative/contact">{"Talk to our team →"}</Link>
        </div>
      </section>
    </main>
  );
}
