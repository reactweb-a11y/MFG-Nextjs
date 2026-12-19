"use client";

import React, { useState } from "react";
import Link from "next/link";
import { creativeWork } from "../../../data/creativeWork";
export default function WorkPage() {
  const [filter, setFilter] = useState("All");
  const filters = ["All", "Creative", "Branding", "Performance"];
  const workList =
    filter === "All"
      ? creativeWork
      : creativeWork.filter((work) => work.pillar === filter);
  return (
    <>
      <section className="ui-container-56-2">
        <div className="ui-eyebrow-blue-4">{"OUR WORK"}</div>
        <h1 className="creative-work-page-title">
          {"810 projects. A few we "}
          <span className="ui-text-coral">{"love"}</span>
          {" talking about."}
        </h1>
        <div className="ui-row-wrap-8">
          {filters.map((f, index) => (
            <React.Fragment key={index}>
              <button
                onClick={() => setFilter(f)}
                aria-pressed={filter === f}
                className="creative-work-button"
                type="button"
                data-selected={filter === f}
              >
                {f}
              </button>
            </React.Fragment>
          ))}
        </div>
      </section>
      <section className="creative-work-content-section">
        {workList.map((w, index) => (
          <React.Fragment key={index}>
            <article className="creative-work-card">
              <div className="creative-work-row-2">
                {w.image && (
                  <img
                    className="portfolio-cover-image"
                    src={w.image}
                    alt=""
                    loading="lazy"
                  />
                )}
                <span>{!w.image && w.img}</span>
                <span className="creative-work-highlight-2">{w.pillar}</span>
              </div>
              <div className="ui-eyebrow-muted-5">{w.ind}</div>
              <div className="ui-eyebrow-3">{w.title}</div>
              <div className="ui-row-wrap-8-3">
                {w.tags.map((t, index) => (
                  <React.Fragment key={index}>
                    <span className="creative-work-label">{t}</span>
                  </React.Fragment>
                ))}
              </div>
            </article>
          </React.Fragment>
        ))}
      </section>

      <section className="ui-section-2">
        <div className="ui-container-36">
          <div className="ui-decoration-360"></div>
          <div className="ui-decoration-yellow"></div>
          <div className="ui-decoration-blue"></div>
          <div className="ui-decoration-teal"></div>
          <h2 className="ui-section-title-8">
            {"Your brand has a next chapter. Let's write it."}
          </h2>
          <Link
            href="/creative/contact"
            className="ui-button-light-interactive"
          >
            {"Book a free growth audit →"}
          </Link>
        </div>
      </section>
    </>
  );
}
