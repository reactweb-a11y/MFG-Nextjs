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
    <div className={`gateway ${stylesClass} gateway-stack`}>
      <main className="gateway-main">
        <Link
          href="/creative"
          aria-label="Enter Mind Frame Creative & Marketing Hub"
          className="gateway-panel creative-panel g017 gateway-action-link"
        >
          <div className="gateway-decoration">
            <div className="gateway-decoration-2"></div>
            <div className="gateway-decoration-3"></div>
            <div className="gateway-decoration-4"></div>
            <div className="gateway-decoration-5"></div>
          </div>
          <div className="gateway-row">
            <span className="gateway-shape"></span>
            01 / CREATIVE &amp; MARKETING HUB
          </div>
          <div className="gateway-block">
            <h1 className="gateway-page-title">
              Make them <span className="ui-text-coral">feel</span> it.
            </h1>
            <p className="gateway-paragraph">
              Brand strategy, identity, films, campaigns and performance
              marketing, built around how your customers think.
            </p>
            <div className="gateway-row-2">
              <span className="gateway-label">Branding</span>
              <span className="gateway-label">Creative &amp; Film</span>
              <span className="gateway-label">Performance Marketing</span>
            </div>
          </div>
          <div className="gateway-stack-2">
            <div className="gateway-card">
              <div className="gateway-row-3">
                <span className="gateway-detail">
                  <span>
                    We <span className="ui-text-coral">Read Minds.</span>
                  </span>
                  <span className="gateway-shape-2"></span>
                  <span>
                    We <span className="ui-text-blue">Build Brands.</span>
                  </span>
                  <span className="gateway-shape-3"></span>
                </span>
                <span className="gateway-detail">
                  <span>
                    We <span className="ui-text-coral">Read Minds.</span>
                  </span>
                  <span className="gateway-shape-2"></span>
                  <span>
                    We <span className="ui-text-blue">Build Brands.</span>
                  </span>
                  <span className="gateway-shape-3"></span>
                </span>
                <span className="gateway-detail">
                  <span>
                    We <span className="ui-text-coral">Read Minds.</span>
                  </span>
                  <span className="gateway-shape-2"></span>
                  <span>
                    We <span className="ui-text-blue">Build Brands.</span>
                  </span>
                  <span className="gateway-shape-3"></span>
                </span>
                <span className="gateway-detail">
                  <span>
                    We <span className="ui-text-coral">Read Minds.</span>
                  </span>
                  <span className="gateway-shape-2"></span>
                  <span>
                    We <span className="ui-text-blue">Build Brands.</span>
                  </span>
                  <span className="gateway-shape-3"></span>
                </span>
                <span className="gateway-detail">
                  <span>
                    We <span className="ui-text-coral">Read Minds.</span>
                  </span>
                  <span className="gateway-shape-2"></span>
                  <span>
                    We <span className="ui-text-blue">Build Brands.</span>
                  </span>
                  <span className="gateway-shape-3"></span>
                </span>
                <span className="gateway-detail">
                  <span>
                    We <span className="ui-text-coral">Read Minds.</span>
                  </span>
                  <span className="gateway-shape-2"></span>
                  <span>
                    We <span className="ui-text-blue">Build Brands.</span>
                  </span>
                  <span className="gateway-shape-3"></span>
                </span>
                <span className="gateway-detail">
                  <span>
                    We <span className="ui-text-coral">Read Minds.</span>
                  </span>
                  <span className="gateway-shape-2"></span>
                  <span>
                    We <span className="ui-text-blue">Build Brands.</span>
                  </span>
                  <span className="gateway-shape-3"></span>
                </span>
                <span className="gateway-detail">
                  <span>
                    We <span className="ui-text-coral">Read Minds.</span>
                  </span>
                  <span className="gateway-shape-2"></span>
                  <span>
                    We <span className="ui-text-blue">Build Brands.</span>
                  </span>
                  <span className="gateway-shape-3"></span>
                </span>
              </div>
            </div>
            <div className="gateway-row-4">
              <span className="gateway-label-2">
                Enter Creative Hub
                <span className="gateway-shape-4">
                  <span className="gateway-decoration-6"></span>
                  <span className="gateway-label-3">→</span>
                </span>
              </span>
            </div>
          </div>
        </Link>
        <div className="orbit-desktop gateway-orbit-desktop">
          <a
            href={studiosUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Mind Frame Studios: films and animation"
            className="g044 gateway-link"
          >
            <svg
              viewBox="0 0 100 100"
              width="126"
              height="126"
              className="gateway-svg"
            >
              <defs>
                <path
                  id="gwRing"
                  d="M50 50m-38 0a38 38 0 1 1 76 0a38 38 0 1 1-76 0"
                ></path>
              </defs>
              <text className="gateway-text">
                <textPath href="#gwRing">
                  MIND FRAME STUDIOS · FILMS · ANIMATION ·{" "}
                </textPath>
              </text>
            </svg>
            <span className="gateway-shape-5">
              <span className="gateway-label-4">▶</span>
            </span>
          </a>
        </div>
        <a
          href={studiosUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="orbit-mobile g049 gateway-mind-frame-studios-link"
        >
          <span className="gateway-shape-6">
            <span className="gateway-label-5">▶</span>
          </span>
          Mind Frame Studios
          <span className="gateway-label-6">· Films &amp; animation</span>
        </a>
        <Link
          href="/it-solutions"
          aria-label="Enter Mind Frame IT Solutions"
          className="gateway-panel it-panel g053 gateway-action-link-2"
        >
          <div className="gateway-decoration-7"></div>
          <div className="gateway-decoration-8">
            <div className="gateway-decoration-9"></div>
            <div className="gateway-decoration-10"></div>
            <div className="gateway-decoration-11"></div>
            <div className="gateway-decoration-12"></div>
            <div className="gateway-decoration-13">
              &gt; deploy --secure
              <br />
              &gt; status: <span className="ui-text-white">online</span>
              <span className="gateway-detail-2">_</span>
            </div>
          </div>
          <div className="gateway-row-5">
            <span className="gateway-shape-7"></span>
            02 / IT SOLUTIONS
          </div>
          <div className="gateway-block-2">
            <h1 className="gateway-page-title">
              Make it <span className="ui-text-yellow">work</span>.
            </h1>
            <p className="gateway-paragraph-2">
              Secure web, app, cloud and enterprise systems for growing
              businesses and government agencies.
            </p>
            <div className="gateway-row-2">
              <span className="gateway-label-7">Web &amp; Mobile Apps</span>
              <span className="gateway-label-7">
                Cloud &amp; Cyber Security
              </span>
              <span className="gateway-label-7">CRM &amp; SaaS</span>
            </div>
          </div>
          <div className="gateway-row-6">
            <span className="gateway-label-8">
              Enter IT Solutions
              <span className="gateway-shape-8">
                <span className="gateway-decoration-14"></span>
                <span className="gateway-label-9">→</span>
              </span>
            </span>
          </div>
        </Link>
      </main>
    </div>
  );
}
