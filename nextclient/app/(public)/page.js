import Link from "next/link";

// Change these settings to match the original design editor controls.
const lead = "Balanced"; // Balanced | Creative-led | IT-led
const motion = "Calm"; // Still | Calm | Energetic
const layout = "Side by side"; // Side by side | Stacked
const studiosUrl = "https://mindframefilms.com"; // Original URL; verify spelling before launch.

export default function GatewayPage() {
  const stylesClass = [
    lead === "Creative-led"
      ? "creative-led"
      : lead === "IT-led"
        ? "it-led"
        : "",
    motion === "Still" ? "still" : motion === "Energetic" ? "energetic" : "",
    layout === "Stacked" ? "stacked" : "",
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <div
      className={`gateway ${stylesClass}`}
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        background: "#0B1220",
      }}
    >
      <main
        style={{
          flex: 1,
          display: "flex",
          flexWrap: "wrap",
          minHeight: "calc(100vh - 96px)",
        }}
      >
        <Link
          href="/creative"
          aria-label="Enter Mind Frame Creative & Marketing Hub"
          className="gateway-panel creative-panel g017"
          style={{
            flex: "var(--gc,1) 1 var(--basis,min(100%,480px))",
            minHeight: "var(--mh,min(620px,92vh))",
            position: "relative",
            overflow: "hidden",
            background: "#FBF7F0",
            color: "#0B1220",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding:
              "clamp(28px,5vw,56px) clamp(22px,5vw,56px) clamp(28px,5vw,52px)",
            transition: "flex-grow .6s cubic-bezier(.2,.8,.2,1),background .4s",
          }}
        >
          <div
            style={{
              position: "absolute",
              right: "-40px",
              top: "70px",
              width: "min(440px,64vw)",
              aspectRatio: 1,
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                position: "absolute",
                left: "6.8%",
                top: "9.1%",
                width: "56.8%",
                height: "65.9%",
                borderRadius: "28px 28px 28px 8px",
                background: "#0D5BD7",
                opacity: 0.92,
                animation:
                  "gwFloatA calc(9s * var(--sp,1)) ease-in-out infinite",
                animationPlayState: "var(--play,running)",
              }}
            ></div>
            <div
              style={{
                position: "absolute",
                left: "120px",
                top: 0,
                width: "260px",
                height: "240px",
                borderRadius: "28px",
                background: "#FFC400",
                opacity: 0.95,
                animation:
                  "gwFloatB calc(11s * var(--sp,1)) ease-in-out infinite",
                animationPlayState: "var(--play,running)",
              }}
            ></div>
            <div
              style={{
                position: "absolute",
                left: "20.5%",
                top: "27.3%",
                width: "52.3%",
                height: "61.4%",
                borderRadius: "30px 30px 30px 10px",
                background: "#FF5A4D",
                opacity: 0.95,
                animation:
                  "gwFloatC calc(8s * var(--sp,1)) ease-in-out infinite",
                animationPlayState: "var(--play,running)",
              }}
            ></div>
            <div
              style={{
                position: "absolute",
                left: "38.6%",
                top: "43.2%",
                width: "20.5%",
                height: "45.5%",
                borderRadius: "24px 24px 0 0",
                background: "#FBF7F0",
                animation:
                  "gwFloatC calc(8s * var(--sp,1)) ease-in-out infinite",
                animationPlayState: "var(--play,running)",
              }}
            ></div>
          </div>
          <div
            style={{
              position: "relative",
              display: "flex",
              alignItems: "center",
              gap: "12px",
              font: "500 12px 'IBM Plex Mono'",
              letterSpacing: ".08em",
              color: "#5B6675",
              animation: "gwIn .7s ease both",
            }}
          >
            <span
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "50%",
                background: "#FF5A4D",
              }}
            ></span>
            01 / CREATIVE &amp; MARKETING HUB
          </div>
          <div
            style={{
              position: "relative",
              maxWidth: "560px",
              animation: "gwIn .8s .1s ease both",
            }}
          >
            <h1
              style={{
                font: "800 clamp(52px,6.4vw,104px)/.95 'Outfit'",
                letterSpacing: "-.04em",
                margin: 0,
                textWrap: "balance",
              }}
            >
              Make them <span style={{ color: "#FF5A4D" }}>feel</span> it.
            </h1>
            <p
              style={{
                fontSize: "19px",
                lineHeight: 1.55,
                color: "#4A5565",
                margin: "22px 0 0",
                maxWidth: "440px",
              }}
            >
              Brand strategy, identity, films, campaigns and performance
              marketing, built around how your customers think.
            </p>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "8px",
                marginTop: "26px",
              }}
            >
              <span
                style={{
                  padding: "8px 14px",
                  borderRadius: "999px",
                  background: "#fff",
                  border: "1px solid #EADFD0",
                  font: "500 14px 'Outfit'",
                }}
              >
                Branding
              </span>
              <span
                style={{
                  padding: "8px 14px",
                  borderRadius: "999px",
                  background: "#fff",
                  border: "1px solid #EADFD0",
                  font: "500 14px 'Outfit'",
                }}
              >
                Creative &amp; Film
              </span>
              <span
                style={{
                  padding: "8px 14px",
                  borderRadius: "999px",
                  background: "#fff",
                  border: "1px solid #EADFD0",
                  font: "500 14px 'Outfit'",
                }}
              >
                Performance Marketing
              </span>
            </div>
          </div>
          <div
            style={{
              position: "relative",
              display: "flex",
              flexDirection: "column",
              gap: "22px",
              animation: "gwIn .8s .2s ease both",
            }}
          >
            <div
              style={{
                position: "relative",
                zIndex: 1,
                background: "#fff",
                borderRadius: "12px",
                boxShadow: "0 10px 30px rgba(11,18,32,.08)",
                overflow: "hidden",
                border: "1.5px solid #EADFD0",
                padding: "14px 0",
              }}
            >
              <div
                style={{
                  display: "flex",
                  width: "max-content",
                  font: "800 clamp(22px,2.4vw,30px)/1 'Outfit'",
                  letterSpacing: "-.02em",
                  color: "#0B1220",
                  animation: "gwMarq calc(18s * var(--sp,1)) linear infinite",
                  animationPlayState: "var(--play,running)",
                }}
              >
                <span
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "22px",
                    paddingRight: "22px",
                    whiteSpace: "nowrap",
                  }}
                >
                  <span>
                    We <span style={{ color: "#FF5A4D" }}>Read Minds.</span>
                  </span>
                  <span
                    style={{
                      width: "12px",
                      height: "12px",
                      borderRadius: "3px",
                      background: "#FFC400",
                      transform: "rotate(45deg)",
                    }}
                  ></span>
                  <span>
                    We <span style={{ color: "#0D5BD7" }}>Build Brands.</span>
                  </span>
                  <span
                    style={{
                      width: "12px",
                      height: "12px",
                      borderRadius: "3px",
                      background: "#00BFA6",
                      transform: "rotate(45deg)",
                    }}
                  ></span>
                </span>
                <span
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "22px",
                    paddingRight: "22px",
                    whiteSpace: "nowrap",
                  }}
                >
                  <span>
                    We <span style={{ color: "#FF5A4D" }}>Read Minds.</span>
                  </span>
                  <span
                    style={{
                      width: "12px",
                      height: "12px",
                      borderRadius: "3px",
                      background: "#FFC400",
                      transform: "rotate(45deg)",
                    }}
                  ></span>
                  <span>
                    We <span style={{ color: "#0D5BD7" }}>Build Brands.</span>
                  </span>
                  <span
                    style={{
                      width: "12px",
                      height: "12px",
                      borderRadius: "3px",
                      background: "#00BFA6",
                      transform: "rotate(45deg)",
                    }}
                  ></span>
                </span>
                <span
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "22px",
                    paddingRight: "22px",
                    whiteSpace: "nowrap",
                  }}
                >
                  <span>
                    We <span style={{ color: "#FF5A4D" }}>Read Minds.</span>
                  </span>
                  <span
                    style={{
                      width: "12px",
                      height: "12px",
                      borderRadius: "3px",
                      background: "#FFC400",
                      transform: "rotate(45deg)",
                    }}
                  ></span>
                  <span>
                    We <span style={{ color: "#0D5BD7" }}>Build Brands.</span>
                  </span>
                  <span
                    style={{
                      width: "12px",
                      height: "12px",
                      borderRadius: "3px",
                      background: "#00BFA6",
                      transform: "rotate(45deg)",
                    }}
                  ></span>
                </span>
                <span
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "22px",
                    paddingRight: "22px",
                    whiteSpace: "nowrap",
                  }}
                >
                  <span>
                    We <span style={{ color: "#FF5A4D" }}>Read Minds.</span>
                  </span>
                  <span
                    style={{
                      width: "12px",
                      height: "12px",
                      borderRadius: "3px",
                      background: "#FFC400",
                      transform: "rotate(45deg)",
                    }}
                  ></span>
                  <span>
                    We <span style={{ color: "#0D5BD7" }}>Build Brands.</span>
                  </span>
                  <span
                    style={{
                      width: "12px",
                      height: "12px",
                      borderRadius: "3px",
                      background: "#00BFA6",
                      transform: "rotate(45deg)",
                    }}
                  ></span>
                </span>
                <span
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "22px",
                    paddingRight: "22px",
                    whiteSpace: "nowrap",
                  }}
                >
                  <span>
                    We <span style={{ color: "#FF5A4D" }}>Read Minds.</span>
                  </span>
                  <span
                    style={{
                      width: "12px",
                      height: "12px",
                      borderRadius: "3px",
                      background: "#FFC400",
                      transform: "rotate(45deg)",
                    }}
                  ></span>
                  <span>
                    We <span style={{ color: "#0D5BD7" }}>Build Brands.</span>
                  </span>
                  <span
                    style={{
                      width: "12px",
                      height: "12px",
                      borderRadius: "3px",
                      background: "#00BFA6",
                      transform: "rotate(45deg)",
                    }}
                  ></span>
                </span>
                <span
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "22px",
                    paddingRight: "22px",
                    whiteSpace: "nowrap",
                  }}
                >
                  <span>
                    We <span style={{ color: "#FF5A4D" }}>Read Minds.</span>
                  </span>
                  <span
                    style={{
                      width: "12px",
                      height: "12px",
                      borderRadius: "3px",
                      background: "#FFC400",
                      transform: "rotate(45deg)",
                    }}
                  ></span>
                  <span>
                    We <span style={{ color: "#0D5BD7" }}>Build Brands.</span>
                  </span>
                  <span
                    style={{
                      width: "12px",
                      height: "12px",
                      borderRadius: "3px",
                      background: "#00BFA6",
                      transform: "rotate(45deg)",
                    }}
                  ></span>
                </span>
                <span
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "22px",
                    paddingRight: "22px",
                    whiteSpace: "nowrap",
                  }}
                >
                  <span>
                    We <span style={{ color: "#FF5A4D" }}>Read Minds.</span>
                  </span>
                  <span
                    style={{
                      width: "12px",
                      height: "12px",
                      borderRadius: "3px",
                      background: "#FFC400",
                      transform: "rotate(45deg)",
                    }}
                  ></span>
                  <span>
                    We <span style={{ color: "#0D5BD7" }}>Build Brands.</span>
                  </span>
                  <span
                    style={{
                      width: "12px",
                      height: "12px",
                      borderRadius: "3px",
                      background: "#00BFA6",
                      transform: "rotate(45deg)",
                    }}
                  ></span>
                </span>
                <span
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "22px",
                    paddingRight: "22px",
                    whiteSpace: "nowrap",
                  }}
                >
                  <span>
                    We <span style={{ color: "#FF5A4D" }}>Read Minds.</span>
                  </span>
                  <span
                    style={{
                      width: "12px",
                      height: "12px",
                      borderRadius: "3px",
                      background: "#FFC400",
                      transform: "rotate(45deg)",
                    }}
                  ></span>
                  <span>
                    We <span style={{ color: "#0D5BD7" }}>Build Brands.</span>
                  </span>
                  <span
                    style={{
                      width: "12px",
                      height: "12px",
                      borderRadius: "3px",
                      background: "#00BFA6",
                      transform: "rotate(45deg)",
                    }}
                  ></span>
                </span>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
              <span
                style={{
                  position: "relative",
                  display: "flex",
                  alignItems: "center",
                  gap: "16px",
                  padding: "10px 10px 10px 28px",
                  background: "#FFC400",
                  color: "#0B1220",
                  borderRadius: "999px",
                  font: "600 18px 'Outfit'",
                  boxShadow: "0 18px 40px rgba(255,196,0,.45)",
                }}
              >
                Enter Creative Hub
                <span
                  style={{
                    position: "relative",
                    width: "52px",
                    height: "52px",
                    borderRadius: "50%",
                    background: "#0B1220",
                    color: "#FFC400",
                    display: "grid",
                    placeItems: "center",
                  }}
                >
                  <span
                    style={{
                      position: "absolute",
                      inset: 0,
                      borderRadius: "50%",
                      border: "2px solid #FFC400",
                      animation:
                        "gwPulse calc(1.8s * var(--sp,1)) ease-out infinite",
                      animationPlayState: "var(--play,running)",
                    }}
                  ></span>
                  <span
                    style={{
                      fontSize: "22px",
                      animation:
                        "gwNudge calc(1.4s * var(--sp,1)) ease-in-out infinite",
                      animationPlayState: "var(--play,running)",
                    }}
                  >
                    →
                  </span>
                </span>
              </span>
            </div>
          </div>
        </Link>
        <div
          className="orbit-desktop"
          style={{ flex: "0 0 0", position: "relative", zIndex: 5 }}
        >
          <a
            href={studiosUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Mind Frame Studios: films and animation"
            className="g044"
            style={{
              position: "absolute",
              left: 0,
              top: "50%",
              transform: "translate(-50%,-50%)",
              width: "138px",
              height: "138px",
              borderRadius: "50%",
              background: "#fff",
              display: "grid",
              placeItems: "center",
              boxShadow: "0 18px 40px rgba(11,18,32,.25)",
              transition: "transform .35s cubic-bezier(.2,.8,.2,1)",
            }}
          >
            <svg
              viewBox="0 0 100 100"
              width="126"
              height="126"
              style={{
                position: "absolute",
                inset: "6px",
                animation: "gwOrbit calc(18s * var(--sp,1)) linear infinite",
                animationPlayState: "var(--play,running)",
              }}
            >
              <defs>
                <path
                  id="gwRing"
                  d="M50 50m-38 0a38 38 0 1 1 76 0a38 38 0 1 1-76 0"
                ></path>
              </defs>
              <text
                style={{
                  font: "600 8.6px 'IBM Plex Mono'",
                  letterSpacing: "2.1px",
                  fill: "#0B1220",
                }}
              >
                <textPath href="#gwRing">
                  MIND FRAME STUDIOS · FILMS · ANIMATION ·{" "}
                </textPath>
              </text>
            </svg>
            <span
              style={{
                width: "50px",
                height: "50px",
                borderRadius: "50%",
                background: "#0B1220",
                color: "#00BFA6",
                display: "grid",
                placeItems: "center",
                flex: "0 0 auto",
              }}
            >
              <span style={{ fontSize: "16px", marginLeft: "2px" }}>▶</span>
            </span>
          </a>
        </div>
        <a
          href={studiosUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="orbit-mobile g049"
          style={{
            flex: "0 0 100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "12px",
            padding: "16px",
            background: "#fff",
            color: "#0B1220",
            font: "600 15px 'Outfit'",
          }}
        >
          <span
            style={{
              width: "34px",
              height: "34px",
              borderRadius: "50%",
              background: "#0B1220",
              color: "#00BFA6",
              display: "grid",
              placeItems: "center",
              flex: "0 0 auto",
            }}
          >
            <span style={{ fontSize: "12px", marginLeft: "2px" }}>▶</span>
          </span>
          Mind Frame Studios
          <span style={{ color: "#8A93A0", fontWeight: 400 }}>
            · Films &amp; animation
          </span>
        </a>
        <Link
          href="/it-solutions"
          aria-label="Enter Mind Frame IT Solutions"
          className="gateway-panel it-panel g053"
          style={{
            flex: "var(--gi,1) 1 var(--basis,min(100%,480px))",
            minHeight: "var(--mh,min(620px,92vh))",
            order: "var(--oi,0)",
            position: "relative",
            overflow: "hidden",
            background: "#0B1220",
            color: "#fff",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding:
              "clamp(28px,5vw,56px) clamp(22px,5vw,56px) clamp(28px,5vw,52px)",
            transition: "flex-grow .6s cubic-bezier(.2,.8,.2,1),background .4s",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.05) 1px,transparent 1px)",
              backgroundSize: "48px 48px",
              maskImage:
                "radial-gradient(ellipse at 75% 40%,#000 15%,transparent 70%)",
              WebkitMaskImage:
                "radial-gradient(ellipse at 75% 40%,#000 15%,transparent 70%)",
              pointerEvents: "none",
            }}
          ></div>
          <div
            style={{
              position: "absolute",
              right: "-20px",
              top: "70px",
              width: "min(440px,64vw)",
              aspectRatio: 1,
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                position: "absolute",
                left: "9.1%",
                top: "9.1%",
                width: "56.8%",
                height: "65.9%",
                borderRadius: "28px 28px 28px 8px",
                border: "3px solid #0D5BD7",
                background: "rgba(13,91,215,.12)",
                animation:
                  "gwFloatA calc(10s * var(--sp,1)) ease-in-out infinite",
                animationPlayState: "var(--play,running)",
              }}
            ></div>
            <div
              style={{
                position: "absolute",
                left: "29.5%",
                top: "2.3%",
                width: "56.8%",
                height: "54.5%",
                borderRadius: "28px",
                border: "3px solid #00BFA6",
                background: "rgba(0,191,166,.08)",
                animation:
                  "gwFloatB calc(12s * var(--sp,1)) ease-in-out infinite",
                animationPlayState: "var(--play,running)",
              }}
            ></div>
            <div
              style={{
                position: "absolute",
                left: "22.7%",
                top: "29.5%",
                width: "52.3%",
                height: "59.1%",
                borderRadius: "30px 30px 30px 10px",
                border: "3px solid rgba(255,255,255,.7)",
                animation:
                  "gwFloatC calc(9s * var(--sp,1)) ease-in-out infinite",
                animationPlayState: "var(--play,running)",
              }}
            ></div>
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                height: "2px",
                background:
                  "linear-gradient(90deg,transparent,#00BFA6,transparent)",
                boxShadow: "0 0 18px #00BFA6",
                animation:
                  "gwScan calc(3.2s * var(--sp,1)) ease-in-out infinite alternate",
                animationPlayState: "var(--play,running)",
              }}
            ></div>
            <div
              style={{
                position: "absolute",
                left: "34%",
                top: "57%",
                font: "500 12px/1.7 'IBM Plex Mono'",
                color: "#00BFA6",
              }}
            >
              &gt; deploy --secure
              <br />
              &gt; status: <span style={{ color: "#fff" }}>online</span>
              <span
                style={{
                  animation: "gwBlink calc(1s * var(--sp,1)) steps(1) infinite",
                  animationPlayState: "var(--play,running)",
                }}
              >
                _
              </span>
            </div>
          </div>
          <div
            style={{
              position: "relative",
              display: "flex",
              alignItems: "center",
              gap: "12px",
              font: "500 12px 'IBM Plex Mono'",
              letterSpacing: ".08em",
              color: "rgba(255,255,255,.65)",
              animation: "gwIn .7s .15s ease both",
            }}
          >
            <span
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "50%",
                background: "#00BFA6",
                boxShadow: "0 0 10px #00BFA6",
              }}
            ></span>
            02 / IT SOLUTIONS
          </div>
          <div
            style={{
              position: "relative",
              maxWidth: "560px",
              animation: "gwIn .8s .25s ease both",
            }}
          >
            <h1
              style={{
                font: "800 clamp(52px,6.4vw,104px)/.95 'Outfit'",
                letterSpacing: "-.04em",
                margin: 0,
                textWrap: "balance",
              }}
            >
              Make it <span style={{ color: "#FFC400" }}>work</span>.
            </h1>
            <p
              style={{
                fontSize: "19px",
                lineHeight: 1.55,
                color: "rgba(255,255,255,.72)",
                margin: "22px 0 0",
                maxWidth: "440px",
              }}
            >
              Secure web, app, cloud and enterprise systems for growing
              businesses and government agencies.
            </p>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "8px",
                marginTop: "26px",
              }}
            >
              <span
                style={{
                  padding: "8px 14px",
                  borderRadius: "999px",
                  border: "1px solid rgba(255,255,255,.18)",
                  background: "rgba(255,255,255,.04)",
                  font: "500 14px 'Outfit'",
                }}
              >
                Web &amp; Mobile Apps
              </span>
              <span
                style={{
                  padding: "8px 14px",
                  borderRadius: "999px",
                  border: "1px solid rgba(255,255,255,.18)",
                  background: "rgba(255,255,255,.04)",
                  font: "500 14px 'Outfit'",
                }}
              >
                Cloud &amp; Cyber Security
              </span>
              <span
                style={{
                  padding: "8px 14px",
                  borderRadius: "999px",
                  border: "1px solid rgba(255,255,255,.18)",
                  background: "rgba(255,255,255,.04)",
                  font: "500 14px 'Outfit'",
                }}
              >
                CRM &amp; SaaS
              </span>
            </div>
          </div>
          <div
            style={{
              position: "relative",
              display: "flex",
              alignItems: "center",
              gap: "18px",
              animation: "gwIn .8s .35s ease both",
            }}
          >
            <span
              style={{
                position: "relative",
                display: "flex",
                alignItems: "center",
                gap: "16px",
                padding: "10px 10px 10px 28px",
                background: "#FF5A4D",
                color: "#fff",
                borderRadius: "999px",
                font: "600 18px 'Outfit'",
                boxShadow: "0 18px 40px rgba(255,90,77,.45)",
              }}
            >
              Enter IT Solutions
              <span
                style={{
                  position: "relative",
                  width: "52px",
                  height: "52px",
                  borderRadius: "50%",
                  background: "#fff",
                  color: "#FF5A4D",
                  display: "grid",
                  placeItems: "center",
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    inset: 0,
                    borderRadius: "50%",
                    border: "2px solid #fff",
                    animation:
                      "gwPulse calc(1.8s * var(--sp,1)) .9s ease-out infinite",
                    animationPlayState: "var(--play,running)",
                  }}
                ></span>
                <span
                  style={{
                    fontSize: "22px",
                    animation:
                      "gwNudge calc(1.4s * var(--sp,1)) .7s ease-in-out infinite",
                    animationPlayState: "var(--play,running)",
                  }}
                >
                  →
                </span>
              </span>
            </span>
          </div>
        </Link>
      </main>

      <style>{`


.gateway a{color:#0D5BD7;text-decoration:none}.gateway a:hover{color:#0B1220}
.gateway *{box-sizing:border-box}
@keyframes gwFloatA{0%,100%{transform:translate(0,0) rotate(-6deg)}50%{transform:translate(14px,-18px) rotate(-2deg)}}
@keyframes gwFloatB{0%,100%{transform:translate(0,0) rotate(4deg)}50%{transform:translate(-16px,12px) rotate(8deg)}}
@keyframes gwFloatC{0%,100%{transform:translate(0,0)}50%{transform:translate(10px,16px)}}
@keyframes gwScan{0%{top:8%}100%{top:92%}}
@keyframes gwNudge{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
@keyframes gwPulse{0%{transform:scale(1);opacity:.55}100%{transform:scale(1.9);opacity:0}}
@keyframes gwBlink{0%,100%{opacity:1}50%{opacity:.2}}
@keyframes gwMarq{from{transform:translateX(0)}to{transform:translateX(-50%)}}
@keyframes gwOrbit{to{transform:rotate(360deg)}}
@keyframes gwIn{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}

.gateway .g017:hover{flex-grow:calc(var(--gc,1) * var(--hv,1.45))!important;background:#FFF1E4!important;color:#0B1220!important}
.gateway .g044:hover{transform:translate(-50%,-50%) scale(1.08)!important}
.gateway .g049:hover{color:#0B1220!important}
.gateway .g053:hover{flex-grow:calc(var(--gi,1) * var(--hv,1.45))!important;background:#0A1A33!important;color:#fff!important}

.gateway { --sp:1; --play:running; --gc:1; --gi:1; --oi:0; --basis:min(100%,480px); --mh:min(620px,92vh); --hv:1.45; font-family:'Outfit',system-ui,sans-serif; }
.gateway.creative-led {--gc:1.4;}
.gateway.it-led {--gi:1.4;--oi:-1;}
.gateway.energetic {--sp:.55;}
.gateway.still {--play:paused;}
.gateway.stacked {--basis:100%;--mh:min(540px,80vh);--hv:1;}
.gateway .orbit-mobile {display:none!important;}
.gateway.stacked .orbit-desktop {display:none!important;}
.gateway.stacked .orbit-mobile {display:flex!important;}
.gateway .brand-fallback {width:48px;height:48px;display:grid;place-items:center;background:#0D5BD7;color:white;border-radius:10px;font-weight:800;font-size:20px;flex-shrink:0;}
.gateway a:focus-visible {outline:3px solid #00BFA6;outline-offset:-4px;}
@media(max-width:959px){.gateway .orbit-desktop{display:none!important}.gateway .orbit-mobile{display:flex!important}.gateway .gateway-panel{flex-basis:100%!important;min-height:max(540px, var(--mh))!important}}
@media(max-width:480px){.gateway .gateway-panel{gap:40px;min-height:620px!important}.gateway .orbit-mobile{flex-wrap:wrap}.gateway .gateway-panel h1{font-size:clamp(44px,12vw,58px)!important}}
@media(prefers-reduced-motion:reduce){.gateway,.gateway *{animation:none!important;transition:none!important}}

`}</style>
    </div>
  );
}
