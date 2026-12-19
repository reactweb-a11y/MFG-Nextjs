"use client";

import React, { useState, useRef } from "react";
const serviceOptions = [
  "Brand Strategy",
  "Creative & Design",
  "Digital Marketing",
  "Website Development",
  "SEO",
  "Other",
];
const budgetOptions = [
  "Under $5,000",
  "$5,000 – $10,000",
  "$10,000 – $25,000",
  "$25,000+",
  "Not sure yet",
];
export default function ContactPage() {
  const [services, setServices] = useState([]);
  const [budget, setBudget] = useState("");
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const inFlight = useRef(false);
  const notSent = !sent;
  const toggleService = (label) => {
    setServices((prev) =>
      prev.includes(label)
        ? prev.filter((item) => item !== label)
        : [...prev, label],
    );
  };
  const chip = (label, selected) => ({
    label,
    selected,
  });
  const needChips = serviceOptions.map((label) =>
    chip(label, services.includes(label)),
  );
  const budgetChips = budgetOptions.map((label) =>
    chip(label, budget === label),
  );
  const resetForm = () => {
    setServices([]);
    setBudget("");
    setFormError("");
    setSent(false);
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (inFlight.current) return;
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      company: formData.get("company"),
      anything: formData.get("anything"),
      services,
      budget,
    };
    inFlight.current = true;
    setSubmitting(true);
    setFormError("");
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL;
      if (!apiUrl) throw new Error("API URL is not configured.");
      const response = await fetch(
        `${apiUrl.replace(/\/$/, "")}/contact/sendCreativeFormMail`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        },
      );
      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to send enquiry.");
      }
      setSent(true);
    } catch (error) {
      setFormError(error.message || "Something went wrong.");
    } finally {
      inFlight.current = false;
      setSubmitting(false);
    }
  };
  return (
    <>
      <section className="creative-contact-hero-section">
        <div>
          <div className="ui-eyebrow-blue-4">{"CONTACT"}</div>
          <h1 className="creative-contact-page-title">
            {"Let's find your next "}
            <span className="ui-text-coral">{"move"}</span>
            {"."}
          </h1>
          <p className="creative-contact-paragraph">
            {
              "Book a free 30-minute growth audit. A senior strategist reviews your brand, creative and channels — and replies within one business day."
            }
          </p>
          <div className="creative-contact-grid">
            <div className="creative-contact-grid-2">
              <span className="ui-eyebrow-muted">{"PHONE"}</span>
              <span className="creative-contact-label-2">
                {"+1 (925) 205 8356 · 909 910 6650"}
              </span>
            </div>
            <div className="creative-contact-grid-2">
              <span className="ui-eyebrow-muted">{"CALIFORNIA"}</span>
              <span className="creative-contact-label-3">
                {
                  "Bishop Ranch 3, 2603 Camino Ramon, Suite 200, San Ramon, CA 94583"
                }
              </span>
            </div>
            <div className="creative-contact-grid-2">
              <span className="ui-eyebrow-muted">{"ARIZONA"}</span>
              <span className="creative-contact-label-3">
                {"740 W University Drive, Tempe, AZ"}
              </span>
            </div>
          </div>
        </div>
        <div className="creative-contact-grid-3">
          {notSent && (
            <>
              <form onSubmit={handleSubmit} className="creative-contact-form">
                <div className="creative-contact-grid-4">
                  <span className="ui-eyebrow-muted-5">
                    {"1 · WHAT DO YOU NEED?"}
                  </span>
                  <div className="ui-row-wrap-8">
                    {needChips.map((c, index) => (
                      <React.Fragment key={index}>
                        <button
                          onClick={() => toggleService(c.label)}
                          aria-pressed={services.includes(c.label)}
                          disabled={submitting}
                          className="creative-contact-button"
                          type="button"
                          data-selected={c.selected}
                        >
                          {c.label}
                        </button>
                      </React.Fragment>
                    ))}
                  </div>
                </div>
                <div className="creative-contact-grid-4">
                  <span className="ui-eyebrow-muted-5">
                    {"2 · BUDGET RANGE"}
                  </span>
                  <div className="ui-row-wrap-8">
                    {budgetChips.map((c, index) => (
                      <React.Fragment key={index}>
                        <button
                          onClick={() => setBudget(c.label)}
                          aria-pressed={budget === c.label}
                          disabled={submitting}
                          className="creative-contact-button"
                          type="button"
                          data-selected={c.selected}
                        >
                          {c.label}
                        </button>
                      </React.Fragment>
                    ))}
                  </div>
                </div>
                <div className="creative-contact-grid-4">
                  <span className="ui-eyebrow-muted-5">{"3 · ABOUT YOU"}</span>
                  <div className="ui-grid-adaptive-12">
                    <input
                      name="name"
                      required
                      placeholder={"Name"}
                      className="creative-contact-input"
                    />
                    <input
                      name="company"
                      placeholder={"Company"}
                      className="creative-contact-input"
                    />
                    <input
                      name="email"
                      type="email"
                      required
                      placeholder={"Work email"}
                      className="creative-contact-input"
                    />
                    <input
                      name="phone"
                      type="tel"
                      placeholder={"Phone"}
                      className="creative-contact-input"
                    />
                  </div>
                  <textarea
                    name="anything"
                    required
                    placeholder={"What does success look like in 6 months?"}
                    rows={4}
                    className="creative-contact-textarea"
                  ></textarea>
                </div>
                {formError && (
                  <p role="alert" className="creative-contact-paragraph-2">
                    {formError}
                  </p>
                )}
                <button
                  disabled={submitting}
                  className="creative-contact-button-2"
                  type="submit"
                >
                  {submitting ? "Sending..." : "Request my free audit →"}
                </button>
                <span className="creative-contact-label-5">
                  {
                    "By submitting, you agree a Mindframe specialist may contact you. See our privacy policy."
                  }
                </span>
              </form>
            </>
          )}
          {sent && (
            <>
              <div className="creative-contact-grid-6">
                <span className="creative-contact-label-6">{"✓"}</span>
                <div className="creative-contact-eyebrow-2">
                  {"Thank you! Your enquiry has been submitted."}
                </div>
                <div className="creative-contact-text">
                  {"Our team will get back to you soon."}
                </div>
                <button
                  onClick={resetForm}
                  className="creative-contact-send-another-button"
                  type="button"
                >
                  {"Send another"}
                </button>
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
