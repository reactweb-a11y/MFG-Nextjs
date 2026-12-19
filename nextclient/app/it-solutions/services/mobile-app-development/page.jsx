import Link from "next/link";
import SelectedWork from "../../../../components/work/SelectedWork";

const accents = ["#0D5BD7", "#FF5A4D", "#FFC400", "#00BFA6"];

const service = {
  short: "mobile app",
  headline: "Native and cross-platform apps for citizens and field teams.",
  intro:
    "We build iOS and Android apps that people actually keep on their phones: secure, accessible and designed around the jobs your users need to get done.",
  glance: [
    ["BEST FOR", "Citizen services, field work, member apps"],
    ["TIMELINE", "Pilot in 12–16 weeks"],
    ["TEAM", "Product designer, 2–3 mobile engineers, QA"],
    ["PLATFORMS", "iOS, Android, tablets"],
  ],
  deliverHead: "From first prototype to app store, and beyond.",
  deliver: [
    [
      "Product design",
      "Research, journeys and prototypes tested with real users.",
    ],
    [
      "Native & cross-platform",
      "Swift and Kotlin, or Flutter / React Native for one codebase.",
    ],
    [
      "Offline-first",
      "Field apps that sync safely when the signal comes back.",
    ],
    [
      "Secure by default",
      "Biometric login, encrypted storage and MDM support.",
    ],
    [
      "Notifications & alerts",
      "Targeted push messaging for reminders and emergencies.",
    ],
    [
      "Store release & analytics",
      "App Store and Google Play submission, crash reporting, usage insights.",
    ],
  ],
  steps: [
    ["Discover", "User research and a feature roadmap."],
    ["Prototype", "Clickable app tested with users in week 3."],
    ["Build", "Sprints with weekly TestFlight / beta builds."],
    ["Release", "Store launch, monitoring and iteration."],
  ],
  uses: [
    [
      "PUBLIC SERVICES",
      "Report an issue, renew a license or book an appointment.",
    ],
    ["FIELD TEAMS", "Inspections and data capture, online or offline."],
    ["ENTERPRISE", "Customer and employee apps tied to your systems."],
  ],
  stack: [
    "Swift",
    "Kotlin",
    "Flutter",
    "React Native",
    "Firebase",
    "GraphQL",
    "Intune MDM",
    "Fastlane",
  ],
  std: ["WCAG 2.2 mobile", "OWASP MASVS", "Privacy by design", "NIST 800-163"],
};

export const metadata = {
  title: "Mobile App Development | Mind Frame Global",
  description: service.intro,
};

export default function Page() {
  return (
    <>
      {/* Hero */}
      <section
        style={{
          position: "relative",
          overflow: "hidden",
          background: "#fff",
          borderBottom: "1px solid #E5E9F2",
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(#E3E8F2 1px,transparent 1px),linear-gradient(90deg,#E3E8F2 1px,transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage:
              "radial-gradient(ellipse at 85% 20%,#000 10%,transparent 60%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at 85% 20%,#000 10%,transparent 60%)",
          }}
        />
        <div
          style={{
            maxWidth: 1320,
            width: "100%",
            margin: "0 auto",
            position: "relative",
            padding:
              "clamp(40px,6vw,64px) clamp(18px,4vw,32px) clamp(56px,8vw,88px)",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,460px),1fr))",
            gap: 48,
            alignItems: "center",
          }}
        >
          <div>
            <nav aria-label="Breadcrumb" className="service-breadcrumb">
              <Link href="/it-solutions">IT Solutions</Link>
              <span>/</span>
              <Link href="/it-solutions/services">{"Build"}</Link>
              <span>/</span>
              <span aria-current="page">{"Mobile App Development"}</span>
            </nav>
            <h1 className="service-title service-title-it">
              {"Mobile App Development"}
            </h1>
            <p
              style={{
                font: "600 clamp(19px,1.8vw,23px)/1.35 'Outfit', sans-serif",
                color: "#0D5BD7",
                margin: "16px 0 0",
                maxWidth: 560,
              }}
            >
              {service.headline}
            </p>
            <p
              style={{
                fontSize: 18,
                lineHeight: 1.6,
                color: "#4A5565",
                margin: "16px 0 0",
                maxWidth: 560,
                textWrap: "pretty",
              }}
            >
              {service.intro}
            </p>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 12,
                marginTop: 32,
              }}
            >
              <Link
                href="/it-solutions/contact"
                style={{
                  display: "inline-block",
                  padding: "16px 22px",
                  background: "#0D5BD7",
                  color: "#fff",
                  borderRadius: 12,
                  fontWeight: 600,
                  fontSize: 16,
                  boxShadow: "0 14px 30px rgba(13,91,215,.3)",
                }}
              >
                Scope my {service.short} project →
              </Link>
              <Link
                href="/it-solutions/ai-scope"
                style={{
                  display: "inline-block",
                  padding: "16px 22px",
                  borderRadius: 12,
                  fontWeight: 600,
                  fontSize: 16,
                  background: "#fff",
                  color: "#0B1220",
                  border: "1.5px solid #D5DDEC",
                  boxShadow: "none",
                }}
              >
                Try Quick Scope ✦
              </Link>
            </div>
          </div>
          <div
            style={{
              background: "#0B1220",
              color: "#fff",
              borderRadius: 18,
              padding: 28,
              boxShadow: "0 30px 60px rgba(11,18,32,.22)",
              display: "grid",
              gap: 20,
              animationDelay: ".1s",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span
                aria-hidden="true"
                style={{ position: "relative", width: 56, height: 56 }}
              >
                <span
                  style={{
                    position: "absolute",
                    left: 0,
                    top: 7,
                    width: 38,
                    height: 44,
                    borderRadius: "11px 11px 11px 3px",
                    background: "#FF5A4D",
                  }}
                />
                <span
                  style={{
                    position: "absolute",
                    left: 16,
                    top: 0,
                    width: 40,
                    height: 38,
                    borderRadius: 11,
                    background: "#FFC400",
                    opacity: 0.92,
                  }}
                />
              </span>
              <span
                style={{
                  font: "500 11.5px 'IBM Plex Mono', monospace",
                  letterSpacing: ".08em",
                  color: "rgba(255,255,255,.55)",
                }}
              >
                AT A GLANCE
              </span>
            </div>
            <dl style={{ display: "grid", gap: 0, margin: 0 }}>
              {service.glance.map(([key, value]) => (
                <div
                  key={key}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "minmax(0,120px) minmax(0,1fr)",
                    gap: 16,
                    padding: "13px 0",
                    borderTop: "1px solid rgba(255,255,255,.1)",
                    fontSize: 15,
                    lineHeight: 1.45,
                  }}
                >
                  <dt
                    style={{
                      font: "500 11.5px/1.7 'IBM Plex Mono', monospace",
                      letterSpacing: ".06em",
                      color: "rgba(255,255,255,.65)",
                    }}
                  >
                    {key}
                  </dt>
                  <dd style={{ margin: 0, overflowWrap: "anywhere" }}>
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* What we deliver */}
      <section
        aria-labelledby="it-deliver-title"
        style={{
          maxWidth: 1320,
          width: "100%",
          margin: "0 auto",
          padding: "40px clamp(18px,4vw,32px)",
          paddingTop: "clamp(64px,8vw,100px)",
        }}
      >
        <div
          style={{
            font: "500 12.5px 'IBM Plex Mono', monospace",
            letterSpacing: ".08em",
            color: "#0D5BD7",
          }}
        >
          01 — WHAT WE DELIVER
        </div>
        <h2
          id="it-deliver-title"
          style={{
            font: "800 clamp(28px,3.4vw,48px)/1.06 'Outfit', sans-serif",
            letterSpacing: "-.035em",
            margin: "14px 0 0",
            textWrap: "balance",
            marginBottom: 36,
            maxWidth: 760,
          }}
        >
          {service.deliverHead}
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fill,minmax(min(100%,300px),1fr))",
            gap: 16,
          }}
        >
          {service.deliver.map(([title, description], i) => (
            <article
              key={title}
              style={{
                background: "#fff",
                border: `1px solid #E1E7F3`,
                borderRadius: 14,
                padding: 24,
                display: "flex",
                flexDirection: "column",
                gap: 10,
              }}
            >
              <span
                style={{
                  font: "500 12px 'IBM Plex Mono', monospace",
                  color: accents[i % accents.length],
                }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3
                style={{
                  font: "700 20px/1.25 'Outfit', sans-serif",
                  letterSpacing: "-.01em",
                  margin: 0,
                }}
              >
                {title}
              </h3>
              <p
                style={{
                  fontSize: 15.5,
                  lineHeight: 1.55,
                  color: "#4A5565",
                  margin: 0,
                }}
              >
                {description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* How we do it */}
      <section
        aria-labelledby="it-process-title"
        style={{
          maxWidth: 1320,
          width: "100%",
          margin: "0 auto",
          padding: "40px clamp(18px,4vw,32px)",
        }}
      >
        <div
          style={{
            background: "#0B1220",
            color: "#fff",
            borderRadius: 18,
            padding: "clamp(28px,5vw,52px)",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.06) 1px,transparent 1px)",
              backgroundSize: "44px 44px",
            }}
          />
          <div style={{ position: "relative" }}>
            <div
              style={{
                font: "500 12.5px 'IBM Plex Mono', monospace",
                letterSpacing: ".08em",
                color: "#00BFA6",
              }}
            >
              02 — HOW WE DO IT
            </div>
            <h2
              id="it-process-title"
              style={{
                font: "800 clamp(28px,3.4vw,48px)/1.06 'Outfit', sans-serif",
                letterSpacing: "-.035em",
                margin: "14px 0 0",
                textWrap: "balance",
                marginBottom: 32,
              }}
            >
              Four phases. Clear sign-offs at each one.
            </h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit,minmax(min(100%,230px),1fr))",
                gap: 14,
              }}
            >
              {service.steps.map(([title, description], i) => (
                <article
                  key={title}
                  style={{
                    background: "#121B2E",
                    border: "1px solid rgba(255,255,255,.08)",
                    borderRadius: 14,
                    padding: 22,
                    display: "flex",
                    flexDirection: "column",
                    gap: 10,
                  }}
                >
                  <span
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 10,
                      background: "#0B1220",
                      boxShadow: `inset 0 -4px 0 ${accents[i % accents.length]}`,
                      display: "grid",
                      placeItems: "center",
                      font: "600 14px 'IBM Plex Mono', monospace",
                    }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3
                    style={{ font: "700 19px 'Outfit', sans-serif", margin: 0 }}
                  >
                    {title}
                  </h3>
                  <p
                    style={{
                      fontSize: 15,
                      lineHeight: 1.55,
                      color: "rgba(255,255,255,.72)",
                      margin: 0,
                    }}
                  >
                    {description}
                  </p>
                </article>
              ))}
            </div>
          </div>
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: 0,
              display: "grid",
              gridTemplateColumns: "repeat(4,1fr)",
              height: 4,
            }}
          >
            {accents.map((color) => (
              <span key={color} style={{ background: color }} />
            ))}
          </div>
        </div>
      </section>

      {/* Who it is for, technology and standards */}
      <section
        aria-labelledby="it-audience-title"
        style={{
          maxWidth: 1320,
          width: "100%",
          margin: "0 auto",
          padding: "40px clamp(18px,4vw,32px)",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,420px),1fr))",
          gap: "40px 64px",
          paddingTop: 60,
          paddingBottom: 60,
        }}
      >
        <div>
          <div
            style={{
              font: "500 12.5px 'IBM Plex Mono', monospace",
              letterSpacing: ".08em",
              color: "#0D5BD7",
            }}
          >
            03 — WHO IT'S FOR
          </div>
          <h2
            id="it-audience-title"
            style={{
              font: "800 clamp(28px,3.4vw,48px)/1.06 'Outfit', sans-serif",
              letterSpacing: "-.035em",
              margin: "14px 0 0",
              textWrap: "balance",
              fontSize: "clamp(28px,3vw,42px)",
              marginBottom: 28,
            }}
          >
            Built for teams like yours.
          </h2>
          <div style={{ display: "grid", gap: 12 }}>
            {service.uses.map(([who, what], i) => (
              <article
                key={who}
                style={{
                  background: "#fff",
                  border: `1px solid #E1E7F3`,
                  borderRadius: 14,
                  borderLeft: 0,
                  padding: "20px 22px",
                  display: "grid",
                  gridTemplateColumns: "minmax(0,150px) minmax(0,1fr)",
                  gap: 16,
                  boxShadow: `inset 4px 0 0 ${accents[(i + 1) % accents.length]}`,
                }}
              >
                <span
                  style={{
                    font: "500 12px/1.5 'IBM Plex Mono', monospace",
                    letterSpacing: ".04em",
                    color: "#5B6675",
                    overflowWrap: "anywhere",
                  }}
                >
                  {who}
                </span>
                <span style={{ fontSize: 15.5, lineHeight: 1.5 }}>{what}</span>
              </article>
            ))}
          </div>
        </div>
        <div style={{ display: "grid", gap: 28, alignContent: "start" }}>
          <div>
            <h3
              style={{
                font: "500 12.5px 'IBM Plex Mono', monospace",
                letterSpacing: ".08em",
                color: "#0D5BD7",
                margin: "0 0 14px",
              }}
            >
              TECHNOLOGY
            </h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {service.stack.map((item) => (
                <span
                  key={item}
                  style={{
                    background: "#fff",
                    border: `1px solid #E1E7F3`,
                    padding: "9px 14px",
                    borderRadius: 999,
                    font: "500 14.5px 'Outfit', sans-serif",
                  }}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
          <div>
            <h3
              style={{
                font: "500 12.5px 'IBM Plex Mono', monospace",
                letterSpacing: ".08em",
                color: "#0D5BD7",
                margin: "0 0 14px",
              }}
            >
              STANDARDS WE WORK TO
            </h3>
            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit,minmax(min(100%,200px),1fr))",
                gap: 10,
              }}
            >
              {service.std.map((item) => (
                <div
                  key={item}
                  style={{
                    background: "#fff",
                    border: `1px solid #E1E7F3`,
                    display: "flex",
                    gap: 10,
                    alignItems: "center",
                    padding: "14px 16px",
                    borderRadius: 12,
                    font: "600 14.5px 'Outfit', sans-serif",
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      width: 22,
                      height: 22,
                      borderRadius: 6,
                      background: "#00BFA6",
                      color: "#0B1220",
                      display: "grid",
                      placeItems: "center",
                      fontSize: 12,
                      flex: "0 0 auto",
                    }}
                  >
                    ✓
                  </span>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <SelectedWork site="it-solutions" category="mobile-app-development" />
      <section className="service-faq">
        <div>
          <div className="service-section-label">04 — QUESTIONS</div>
          <h2>{"What buyers usually ask."}</h2>
        </div>
        <div className="service-faq-list">
          <details name="service-faq" open>
            <summary>
              {"Native or cross-platform?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "We recommend based on your features, budget and team. Cross-platform suits most service apps; native wins for heavy device features."
              }
            </p>
          </details>
          <details name="service-faq">
            <summary>
              {"Can the app work without internet?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "Yes. We design offline-first so data is captured and synced securely later."
              }
            </p>
          </details>
          <details name="service-faq">
            <summary>
              {"Do you handle app store approval?"}
              <span aria-hidden="true" />
            </summary>
            <p>
              {
                "Yes, including accounts, listings, privacy labels and review responses."
              }
            </p>
          </details>
        </div>
      </section>
      <nav aria-label="Related services" className="service-related">
        <div className="service-section-label">RELATED SERVICES</div>
        <div className="service-related-grid">
          <Link href="/it-solutions/services/web-development">
            <span>
              <small>{"Build"}</small>
              <strong>{"Web Development"}</strong>
            </span>
            <span className="service-related-arrow" aria-hidden="true">
              →
            </span>
          </Link>
          <Link href="/it-solutions/services/saas-development">
            <span>
              <small>{"Build"}</small>
              <strong>{"SaaS Development"}</strong>
            </span>
            <span className="service-related-arrow" aria-hidden="true">
              →
            </span>
          </Link>
          <Link href="/it-solutions/services/cyber-security">
            <span>
              <small>{"Run & Secure"}</small>
              <strong>{"Cyber Security"}</strong>
            </span>
            <span className="service-related-arrow" aria-hidden="true">
              →
            </span>
          </Link>
        </div>
      </nav>
      <section id="service-contact" className="service-cta">
        <div className="service-cta-inner">
          <img src="/assets/mf-icon.png" alt="" />
          <div>
            <h2>{"Have an app idea or a field process to digitize?"}</h2>
            <p>A solutions architect replies within one business day.</p>
          </div>
          <Link href="/it-solutions/contact">{"Talk to our team →"}</Link>
        </div>
      </section>
    </>
  );
}
