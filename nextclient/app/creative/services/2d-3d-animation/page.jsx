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
              <span aria-current="page">{"2D / 3D Animation"}</span>
            </nav>
            <div className="service-eyebrow">
              {"CREATIVE · 2D / 3D ANIMATION"}
            </div>
            <h1 className="service-title">
              {"Give complex ideas a simpler way to "}
              <span>{"move."}</span>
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
                " Animation can make a process easier to understand, bring an abstract idea to life or show a product in a way that static imagery cannot. Mind Frame develops animation and motion content around the story, audience and intended use—whether the requirement is an explainer, product visualisation, campaign asset or brand film element."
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
                {"Choose the right visual language"}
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
                {"From script and storyboard to motion"}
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
                {"Designed for the destination"}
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
                {"Make the message easy to follow"}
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
                  {"Choose the right visual language"}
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
                  "We define the communication objective and select an approach suited to the subject: 2D illustration, motion graphics, 3D modelling, product visualisation or a combination."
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
                  {"From script and storyboard to motion"}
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
                  "The process can include concept development, script, visual references, storyboard, style frames, animation, sound and final edits. Review points are agreed before production begins."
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
                  {"Designed for the destination"}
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
                  "We plan aspect ratios, duration, captions and cutdowns around the intended placements, such as websites, presentations, events, social channels or paid campaigns."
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
                  {"Make the message easy to follow"}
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
