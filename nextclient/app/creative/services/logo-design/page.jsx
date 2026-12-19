import Link from "next/link";
import SelectedWork from "../../../../components/work/SelectedWork";
export const metadata = {
  title: "Logo Design Agency | Custom Logo Systems | Mind Frame Global",
  description:
    "Build a distinctive logo system with Mind Frame Global. We design memorable, versatile brand marks supported by practical usage rules and production-ready assets.",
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
              <span aria-current="page">{"Logo Design"}</span>
            </nav>
            <div className="service-eyebrow">{"CREATIVE · LOGO DESIGN"}</div>
            <h1 className="service-title">
              {"Make your first impression unmistakably "}
              <span>{"yours."}</span>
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
                "A logo is often the first recognisable expression of a brand, but an effective logo must do more than look good. It needs to communicate the right idea, work across formats and remain recognisable as the business grows. Mind Frame approaches logo design as part of a larger identity system, connecting the mark to the brand's positioning, audience and personality."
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
                {"A logo with a job to do"}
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
                {"From exploration to a usable system"}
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
                {"What the engagement can include"}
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
                {"Designed for consistency"}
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
                  {"A logo with a job to do"}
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
                  "We begin by understanding the business, audience, category and competitive landscape. That context helps us identify the visual territory the brand can credibly own and the associations the logo should create."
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
                  {"From exploration to a usable system"}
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
                  "We develop and refine creative directions, test them across relevant applications and prepare a practical logo suite. The goal is a mark that works on a website, social profile, presentation, packaging, signage and other real-world touchpoints."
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
                  {"What the engagement can include"}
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
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "8px",
                    marginTop: "14px",
                  }}
                >
                  <span
                    style={{
                      padding: "10px 15px",
                      border: "1px solid #C9C4B8",
                      borderRadius: "999px",
                      font: "500 14.5px 'Outfit'",
                    }}
                  >
                    {"Primary and secondary logo variations"}
                  </span>
                  <span
                    style={{
                      padding: "10px 15px",
                      border: "1px solid #C9C4B8",
                      borderRadius: "999px",
                      font: "500 14.5px 'Outfit'",
                    }}
                  >
                    {"Symbol and wordmark development"}
                  </span>
                  <span
                    style={{
                      padding: "10px 15px",
                      border: "1px solid #C9C4B8",
                      borderRadius: "999px",
                      font: "500 14.5px 'Outfit'",
                    }}
                  >
                    {"Colour and monochrome versions"}
                  </span>
                  <span
                    style={{
                      padding: "10px 15px",
                      border: "1px solid #C9C4B8",
                      borderRadius: "999px",
                      font: "500 14.5px 'Outfit'",
                    }}
                  >
                    {"Clear-space and minimum-size guidance"}
                  </span>
                  <span
                    style={{
                      padding: "10px 15px",
                      border: "1px solid #C9C4B8",
                      borderRadius: "999px",
                      font: "500 14.5px 'Outfit'",
                    }}
                  >
                    {"File formats for digital and print"}
                  </span>
                  <span
                    style={{
                      padding: "10px 15px",
                      border: "1px solid #C9C4B8",
                      borderRadius: "999px",
                      font: "500 14.5px 'Outfit'",
                    }}
                  >
                    {"Basic usage rules"}
                  </span>
                </div>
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
                  {"Designed for consistency"}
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
                  "A logo should not have to be reinvented every time someone creates a new asset. We provide the core files and guidance teams need to use it consistently."
                }
              </div>
            </div>
          </div>
        </div>
      </section>
      <SelectedWork category="logo-design" />
      <section className="service-faq">
        <div>
          <div className="service-section-label">03 — QUESTIONS</div>
          <h2>{"Logo Design, answered."}</h2>
        </div>
        <div className="service-faq-list">
          <details name="service-faq">
            <summary>
              {"What makes a logo effective?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "An effective logo is distinctive, appropriate to the brand, legible at different sizes and flexible across digital and physical applications."
              }
            </p>
          </details>
          <details name="service-faq">
            <summary>
              {"Do you redesign existing logos?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "Yes. We can assess an existing mark, identify what should be retained and develop a refreshed direction when the business or audience has changed."
              }
            </p>
          </details>
          <details name="service-faq">
            <summary>
              {"Will we receive editable files?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "Final file formats and source-file handover are agreed in the project scope. The deliverables are prepared for the intended digital and print uses."
              }
            </p>
          </details>
        </div>
      </section>
      <nav aria-label="Related services" className="service-related">
        <div className="service-section-label">RELATED SERVICES</div>
        <div className="service-related-grid">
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
          <Link href="/creative/services/2d-3d-animation">
            <span>
              <small>{"CREATIVE"}</small>
              <strong>{"2D / 3D Animation"}</strong>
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
                "Have a brand that needs a clearer visual signature? Talk to our creative team about a logo design brief."
              }
            </h2>
          </div>
          <Link href="/creative/contact">{"Talk to our team →"}</Link>
        </div>
      </section>
    </main>
  );
}
