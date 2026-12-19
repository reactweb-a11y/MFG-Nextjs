import Link from "next/link";
import SelectedWork from "../../../../components/work/SelectedWork";
export const metadata = {
  title: "Email Marketing & Automation Agency | Mind Frame Global",
  description:
    "Build relevant email campaigns and automated customer journeys that support lead nurturing, retention and customer communication.",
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
              <span aria-current="page">{"Email Marketing"}</span>
            </nav>
            <div className="service-eyebrow service-eyebrow-dark">
              {"PERFORMANCE · EMAIL MARKETING"}
            </div>
            <h1 className="service-title">
              {"Make every message worth "}
              <span>{"opening."}</span>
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
                " Email remains a useful channel for communicating with prospects and customers when messages are relevant, timely and expected. Mind Frame develops email programmes around audience needs and lifecycle stages, combining campaign planning, content, segmentation and automation to support meaningful engagement."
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
                objectPosition: "center",
                display: "block",
              }}
              src={"/assets/creative-services/email-marketing-1.jpg"}
              alt={"Laptop showing an email inbox and campaign messages"}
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
              {"Map the customer lifecycle"}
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
                "We identify key audience groups, lifecycle stages and communication moments—from enquiry and onboarding to repeat engagement and retention."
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
              {"Create useful messages"}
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
                "Email content should have a clear purpose, a relevant subject line and one understandable next step. We align messaging with the brand voice and campaign objective."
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
              {"Build journeys and automation"}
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
                "Where supported by the platform and data, workflows can trigger communications based on actions, preferences or lifecycle events."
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
              {"Measure and improve"}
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
                "Reporting can review delivery, engagement, clicks, conversions, unsubscribes and other meaningful indicators, while respecting consent and applicable privacy requirements."
              }
            </p>
          </div>
        </div>
      </section>
      <SelectedWork category="email-marketing" />
      <section className="service-faq">
        <div>
          <div className="service-section-label">03 — QUESTIONS</div>
          <h2>{"Email Marketing, answered."}</h2>
        </div>
        <div className="service-faq-list">
          <details name="service-faq">
            <summary>
              {"What is email automation?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "Email automation sends relevant messages based on defined triggers, audience attributes or lifecycle events rather than requiring each message to be sent manually."
              }
            </p>
          </details>
          <details name="service-faq">
            <summary>
              {"Can you work with an existing email platform?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "Yes, subject to access, platform capability and the agreed scope. We can review the current setup and recommend improvements."
              }
            </p>
          </details>
          <details name="service-faq">
            <summary>
              {"How do you approach email consent?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "Email programmes should follow applicable privacy, consent and unsubscribe requirements in the markets where messages are sent."
              }
            </p>
          </details>
        </div>
      </section>
      <nav aria-label="Related services" className="service-related">
        <div className="service-section-label">RELATED SERVICES</div>
        <div className="service-related-grid">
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
          <Link href="/creative/services/ui-ux-design">
            <span>
              <small>{"CREATIVE"}</small>
              <strong>{"UI / UX Design"}</strong>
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
                "Want to turn email into a more useful customer channel? Let's map the journey."
              }
            </h2>
          </div>
          <Link href="/creative/contact">{"Talk to our team →"}</Link>
        </div>
      </section>
    </main>
  );
}
