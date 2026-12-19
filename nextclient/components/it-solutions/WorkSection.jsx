"use client";

import Link from "next/link";
import { itSolutionWork } from "../../data/itSolutionWork";
export default function WorkSection({ home = false }) {
  const showViewAll = home;
  const visibleWork = home ? itSolutionWork.slice(0, 3) : itSolutionWork;
  return (
    <section id="work" className="it-work-section-work-section">
      <div className="ui-container-56-4">
        <div className="it-work-section-row">
          <div>
            <div className="ui-eyebrow-teal">
              {showViewAll ? "04 — SELECTED WORK" : "OUR WORK"}
            </div>

            <h2 className="it-work-section-section-title">
              Shipped, secured, supported.
            </h2>
          </div>

          {showViewAll && (
            <Link
              href="/it-solutions/work"
              className="it-work-section-all-case-studies-link"
            >
              All case studies →
            </Link>
          )}
        </div>

        <div className="it-work-section-grid">
          {visibleWork.map((w, index) => (
            <article key={index} className="it-work-section-card">
              <div className="it-work-section-row-2" data-tone={w.c}>
                <div className="it-work-section-decoration">
                  {w.image && (
                    <img
                      className="portfolio-cover-image"
                      src={w.image}
                      alt=""
                      loading="lazy"
                    />
                  )}
                  {!w.image && w.img}
                </div>

                <span className="it-work-section-label">{w.ind}</span>
              </div>

              <div className="it-work-section-stack">
                <div className="it-work-section-eyebrow-2">{w.title}</div>

                <div className="ui-row-wrap-8-3">
                  {w.tags.map((tag) => (
                    <span key={tag} className="it-work-section-label-2">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
