"use client";

import Link from "next/link";
export default function Footer(props = {}) {
  return (
    <>
      <footer className="it-footer-footer">
        <div className="it-footer-container">
          <div>
            <Link
              href="/it-solutions"
              aria-label="Mind Frame Global Home"
              className="ui-link-3"
            >
              <img
                src="/assets/mind_frame_global-logo.png"
                alt="Mind Frame Global"
                className="ui-brand-logo"
              />
            </Link>
            {"Secure technology for agencies and enterprises."}
          </div>
          <div>
            <div className="it-footer-block">{"Build"}</div>
            {"Web Development"}
            <br />
            {"Mobile Apps"}
            <br />
            {"CRM Development"}
            <br />
            {"SaaS Development"}
          </div>
          <div>
            <div className="it-footer-block">{"Run & Secure"}</div>
            {"Cloud Computing"}
            <br />
            {"Cyber Security"}
            <br />
            {"Database & Mining"}
            <br />
            {"Managed Services"}
          </div>
          <div>
            <div className="it-footer-block">{"Mind Frame Global"}</div>
            <Link href={"/creative"} className="ui-text-yellow">
              {"Creative & Marketing Hub →"}
            </Link>
            <br />
            {"About"}
            <br />
            {"Careers"}
          </div>
        </div>
        <div className="it-footer-container-2">
          <span>{"© 2026 Mind Frame Global LLC"}</span>
          <span>{"Accessibility · Privacy · Vulnerability Disclosure"}</span>
        </div>
      </footer>
    </>
  );
}
