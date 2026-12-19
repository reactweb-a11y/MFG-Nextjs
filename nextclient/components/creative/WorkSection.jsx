"use client";

import React from "react";
import Link from "next/link";
import { creativeWork } from "../../data/creativeWork";
export default function WorkSection() {
  const goWork = "/creative/work";
  return (
    <section className="ui-section-dark">
      <div className="ui-container-56-4">
        <div className="creative-work-section-row">
          <div>
            <div className="ui-eyebrow-teal-3">{"02 — OUR WORK"}</div>
            <h2 className="creative-work-section-section-title">
              {"Ideas that earned their keep."}
            </h2>
          </div>
          <Link
            href={goWork}
            className="creative-work-section-all-case-studies-link"
          >
            {"All case studies →"}
          </Link>
        </div>
        <div className="creative-work-section-grid">
          {creativeWork.slice(0, 3).map((w, index) => (
            <React.Fragment key={index}>
              <Link href={goWork} className="creative-work-section-link">
                <div className="creative-work-section-row-2">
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
                <div className="creative-work-section-eyebrow-2">{w.ind}</div>
                <div className="ui-eyebrow-3">{w.title}</div>
                <div className="ui-row-wrap-8-3">
                  {w.tags.map((t, index) => (
                    <React.Fragment key={index}>
                      <span className="creative-work-section-label">{t}</span>
                    </React.Fragment>
                  ))}
                </div>
              </Link>
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
