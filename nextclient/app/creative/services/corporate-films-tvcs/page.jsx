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
              <span aria-current="page">{"Corporate Films & TVCs"}</span>
            </nav>
            <div className="service-eyebrow service-eyebrow-dark">
              {"CREATIVE · CORPORATE FILMS & TVCS"}
            </div>
            <h1 className="service-title">
              {"Tell the story only your brand can "}
              <span>{"tell."}</span>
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
                " A corporate film or television commercial needs a clear purpose before the camera rolls. Mind Frame Studios brings concept development, scripting, production and post-production together to create films that communicate a brand, organisation, product or campaign idea with clarity and craft."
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
              aspectRatio: "16/9",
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
              src={"/assets/creative-services/corporate-film-hero.png"}
              alt={
                "Aerial 3D visualisation of a resort with a lake, cricket ground, tennis court and landscaped grounds"
              }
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
              {"Find the story"}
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
                "We begin with the communication objective, audience, key message and distribution plan. This shapes the creative concept, tone, length and production approach."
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
              {"Plan every frame"}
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
                "Pre-production can include scriptwriting, treatment, storyboard, casting, location planning, shot lists, production scheduling and approvals."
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
              {"Produce with purpose"}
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
                "Production is planned around the approved creative and practical requirements. The scope may include filming, direction, camera, lighting, sound, interviews, product shots and on-location coordination."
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
              {"Finish for every channel"}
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
