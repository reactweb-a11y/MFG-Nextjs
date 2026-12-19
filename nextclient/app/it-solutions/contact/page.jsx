"use client";

import { useState, useRef } from "react";

// Editable IT enquiry options.
const intentOptions = [
  "RFP / RFI",
  "Software Development",
  "Cloud & Infrastructure",
  "Cybersecurity",
  "AI & Automation",
  "Other",
];
export default function Page() {
  const [intents, setIntents] = useState([]);
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const inFlight = useRef(false);
  const toggleIntent = (label) => {
    setIntents((prev) =>
      prev.includes(label)
        ? prev.filter((item) => item !== label)
        : [...prev, label],
    );
  };
  const resetForm = () => {
    setIntents([]);
    setFormError("");
    setSent(false);
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (inFlight.current) return;
    const fields = new FormData(e.currentTarget);
    const data = {
      name: String(fields.get("name") || "").trim(),
      company: String(fields.get("company") || "").trim(),
      email: String(fields.get("email") || "").trim(),
      anything: String(fields.get("anything") || "").trim(),
      intents,
    };
    if (!data.name || !data.email || !data.anything) {
      setFormError("Please enter your name, email and project requirements.");
      return;
    }
    inFlight.current = true;
    setSubmitting(true);
    setFormError("");
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL;
      if (!apiUrl) throw new Error("API URL is not configured.");
      const response = await fetch(
        `${apiUrl.replace(/\/$/, "")}/contact/sendITFormMail`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        },
      );
      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.success) {
        throw new Error(result?.message || "Unable to submit your request.");
      }
      setSent(true);
    } catch (error) {
      setFormError(error.message || "Something went wrong. Please try again.");
    } finally {
      inFlight.current = false;
      setSubmitting(false);
    }
  };
  return (
    <>
      <div className="ui-block-7">
        <section id={"contact"} className="ui-section-2">
          <div className="ui-container-grid-3">
            <div className="ui-block-dark">
              <img
                src={"/assets/mf-icon.png"}
                alt={""}
                className="ui-brand-icon"
                onError={(e) =>
                  e.currentTarget.classList.add("asset-unavailable")
                }
              />
              <h2 className="ui-section-title-11">
                {"Have an RFP, an RFI, or a hard problem?"}
              </h2>
              <p className="ui-body-copy-muted-18-4">
                {"A solutions architect replies within one business day."}
              </p>
              <div className="ui-grid-10">
                <span>{"+1 (925) 205 8356"}</span>
                <span>{"San Ramon, CA · Tempe, AZ · Mumbai"}</span>
              </div>
            </div>
            <div className="ui-grid-16-5">
              {!sent && (
                <>
                  <form onSubmit={handleSubmit} className="ui-grid-16-6">
                    <div className="ui-row-wrap-8">
                      {intentOptions.map((label) => {
                        const selected = intents.includes(label);
                        return (
                          <button
                            key={label}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => toggleIntent(label)}
                            disabled={submitting}
                            className="ui-button-outline-interactive"
                            data-selected={selected}
                          >
                            {label}
                          </button>
                        );
                      })}
                    </div>
                    <div className="ui-grid-adaptive-12">
                      <input
                        name="name"
                        required
                        maxLength={120}
                        autoComplete="name"
                        aria-label="Name"
                        placeholder={"Name"}
                        className="ui-input-2"
                      />
                      <input
                        name="company"
                        maxLength={200}
                        autoComplete="organization"
                        aria-label="Agency / Company"
                        placeholder={"Agency / Company"}
                        className="ui-input-2"
                      />
                    </div>
                    <input
                      name="email"
                      type="email"
                      required
                      maxLength={254}
                      autoComplete="email"
                      aria-label="Work email (.gov welcome)"
                      placeholder={"Work email (.gov welcome)"}
                      className="ui-input-3"
                    />
                    <textarea
                      name="anything"
                      aria-label="Project requirements"
                      required
                      maxLength={5000}
                      rows={3}
                      placeholder={
                        "What are you trying to build, fix or secure?"
                      }
                      className="ui-textarea"
                    ></textarea>
                    {formError && (
                      <p role="alert" className="ui-body-copy-4">
                        {formError}
                      </p>
                    )}
                    <button
                      disabled={submitting}
                      className="ui-button-primary-interactive-3"
                      type="submit"
                    >
                      {submitting
                        ? "Sending..."
                        : "Request a technical briefing →"}
                    </button>
                  </form>
                </>
              )}
              {sent && (
                <>
                  <div className="ui-grid-14">
                    <span className="ui-label-dark-24">{"✓"}</span>
                    <div className="ui-body-copy-5">
                      {"Thank you! Your request has been submitted."}
                    </div>
                    <div className="ui-body-copy-muted-16-2">
                      {"Our solutions team will get back to you soon."}
                    </div>
                    <button
                      onClick={resetForm}
                      className="ui-button-light-4"
                      type="button"
                    >
                      {"Send another"}
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
