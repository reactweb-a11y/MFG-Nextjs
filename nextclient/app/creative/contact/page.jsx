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
    bd: selected ? "#0D5BD7" : "#D2CEC4",
    bg: selected ? "#0D5BD7" : "#fff",
    fg: selected ? "#fff" : "#0B1220",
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
          headers: { "Content-Type": "application/json" },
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
      <section
        style={{
          maxWidth: "1320px",
          margin: "0 auto",
          padding:
            "clamp(56px,9vw,96px) clamp(18px,4vw,32px) clamp(56px,9vw,120px)",
          width: "100%",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,440px),1fr))",
          gap: "64px",
        }}
      >
        <div>
          <div
            style={{
              font: "500 12px 'IBM Plex Mono'",
              letterSpacing: ".08em",
              color: "#0D5BD7",
            }}
          >
            {"CONTACT"}
          </div>
          <h1
            style={{
              font: "700 clamp(44px,5vw,72px)/1.02 'Outfit'",
              letterSpacing: "-.03em",
              margin: "20px 0 24px",
              textWrap: "balance",
            }}
          >
            {"Let's find your next "}
            <span style={{ color: "#FF5A4D" }}>{"move"}</span>
            {"."}
          </h1>
          <p
            style={{
              fontSize: "18px",
              lineHeight: "1.6",
              color: "#4A5565",
              margin: "0 0 40px",
              maxWidth: "480px",
            }}
          >
            {
              "Book a free 30-minute growth audit. A senior strategist reviews your brand, creative and channels — and replies within one business day."
            }
          </p>
          <div
            style={{
              display: "grid",
              gap: "0",
              borderTop: "1px solid #D9D5CB",
            }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "120px 1fr",
                gap: "16px",
                padding: "18px 0",
                borderBottom: "1px solid #D9D5CB",
              }}
            >
              <span
                style={{ font: "500 12px 'IBM Plex Mono'", color: "#5B6675" }}
              >
                {"PHONE"}
              </span>
              <span style={{ fontSize: "16px" }}>
                {"+1 (925) 205 8356 · 909 910 6650"}
              </span>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "120px 1fr",
                gap: "16px",
                padding: "18px 0",
                borderBottom: "1px solid #D9D5CB",
              }}
            >
              <span
                style={{ font: "500 12px 'IBM Plex Mono'", color: "#5B6675" }}
              >
                {"CALIFORNIA"}
              </span>
              <span style={{ fontSize: "16px", lineHeight: "1.5" }}>
                {
                  "Bishop Ranch 3, 2603 Camino Ramon, Suite 200, San Ramon, CA 94583"
                }
              </span>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "120px 1fr",
                gap: "16px",
                padding: "18px 0",
                borderBottom: "1px solid #D9D5CB",
              }}
            >
              <span
                style={{ font: "500 12px 'IBM Plex Mono'", color: "#5B6675" }}
              >
                {"ARIZONA"}
              </span>
              <span style={{ fontSize: "16px", lineHeight: "1.5" }}>
                {"740 W University Drive, Tempe, AZ"}
              </span>
            </div>
          </div>
        </div>
        <div
          style={{
            background: "#fff",
            border: "1px solid #E1DDD3",
            borderRadius: "16px",
            padding: "clamp(22px,4vw,36px)",
            display: "grid",
            gap: "22px",
            boxShadow: "0 30px 60px rgba(10,22,38,.08)",
            alignSelf: "start",
          }}
        >
          {notSent && (
            <>
              <form
                onSubmit={handleSubmit}
                style={{ display: "grid", gap: "22px" }}
              >
                <div style={{ display: "grid", gap: "10px" }}>
                  <span
                    style={{
                      font: "500 12px 'IBM Plex Mono'",
                      letterSpacing: ".06em",
                      color: "#5B6675",
                    }}
                  >
                    {"1 · WHAT DO YOU NEED?"}
                  </span>
                  <div
                    style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}
                  >
                    {needChips.map((c, index) => (
                      <React.Fragment key={index}>
                        <button
                          onClick={() => toggleService(c.label)}
                          aria-pressed={services.includes(c.label)}
                          disabled={submitting}
                          style={{
                            padding: "11px 16px",
                            borderRadius: "999px",
                            font: "500 14px 'Outfit'",
                            cursor: "pointer",
                            border: `1px solid ${c.bd}`,
                            background: c.bg,
                            color: c.fg,
                          }}
                          type="button"
                        >
                          {c.label}
                        </button>
                      </React.Fragment>
                    ))}
                  </div>
                </div>
                <div style={{ display: "grid", gap: "10px" }}>
                  <span
                    style={{
                      font: "500 12px 'IBM Plex Mono'",
                      letterSpacing: ".06em",
                      color: "#5B6675",
                    }}
                  >
                    {"2 · BUDGET RANGE"}
                  </span>
                  <div
                    style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}
                  >
                    {budgetChips.map((c, index) => (
                      <React.Fragment key={index}>
                        <button
                          onClick={() => setBudget(c.label)}
                          aria-pressed={budget === c.label}
                          disabled={submitting}
                          style={{
                            padding: "11px 16px",
                            borderRadius: "999px",
                            font: "500 14px 'Outfit'",
                            cursor: "pointer",
                            border: `1px solid ${c.bd}`,
                            background: c.bg,
                            color: c.fg,
                          }}
                          type="button"
                        >
                          {c.label}
                        </button>
                      </React.Fragment>
                    ))}
                  </div>
                </div>
                <div style={{ display: "grid", gap: "10px" }}>
                  <span
                    style={{
                      font: "500 12px 'IBM Plex Mono'",
                      letterSpacing: ".06em",
                      color: "#5B6675",
                    }}
                  >
                    {"3 · ABOUT YOU"}
                  </span>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns:
                        "repeat(auto-fit,minmax(min(100%,180px),1fr))",
                      gap: "12px",
                    }}
                  >
                    <input
                      name="name"
                      required
                      placeholder={"Name"}
                      style={{
                        padding: "15px",
                        border: "1px solid #D2CEC4",
                        borderRadius: "8px",
                        font: "400 15px 'Outfit'",
                        minWidth: "0",
                        background: "#FBFAF7",
                      }}
                    />
                    <input
                      name="company"
                      placeholder={"Company"}
                      style={{
                        padding: "15px",
                        border: "1px solid #D2CEC4",
                        borderRadius: "8px",
                        font: "400 15px 'Outfit'",
                        minWidth: "0",
                        background: "#FBFAF7",
                      }}
                    />
                    <input
                      name="email"
                      type="email"
                      required
                      placeholder={"Work email"}
                      style={{
                        padding: "15px",
                        border: "1px solid #D2CEC4",
                        borderRadius: "8px",
                        font: "400 15px 'Outfit'",
                        minWidth: "0",
                        background: "#FBFAF7",
                      }}
                    />
                    <input
                      name="phone"
                      type="tel"
                      placeholder={"Phone"}
                      style={{
                        padding: "15px",
                        border: "1px solid #D2CEC4",
                        borderRadius: "8px",
                        font: "400 15px 'Outfit'",
                        minWidth: "0",
                        background: "#FBFAF7",
                      }}
                    />
                  </div>
                  <textarea
                    name="anything"
                    required
                    placeholder={"What does success look like in 6 months?"}
                    rows={4}
                    style={{
                      padding: "15px",
                      border: "1px solid #D2CEC4",
                      borderRadius: "8px",
                      font: "400 15px/1.5 'Outfit'",
                      resize: "vertical",
                      background: "#FBFAF7",
                    }}
                  ></textarea>
                </div>
                {formError && (
                  <p
                    role="alert"
                    style={{ color: "#B91C1C", fontSize: "14px", margin: 0 }}
                  >
                    {formError}
                  </p>
                )}
                <button
                  disabled={submitting}
                  style={{
                    padding: "18px",
                    background: "#FFC400",
                    color: "#0B1220",
                    border: "0",
                    borderRadius: "8px",
                    font: "600 16px 'Outfit'",
                    cursor: "pointer",
                    boxShadow: "0 8px 24px rgba(255,196,0,.3)",
                  }}
                  onMouseEnter={(e) =>
                    Object.assign(e.currentTarget.style, {
                      background: "#F0B400",
                    })
                  }
                  onMouseLeave={(e) => {
                    const base = {
                      padding: "18px",
                      background: "#FFC400",
                      color: "#0B1220",
                      border: "0",
                      borderRadius: "8px",
                      font: "600 16px 'Outfit'",
                      cursor: "pointer",
                      boxShadow: "0 8px 24px rgba(255,196,0,.3)",
                    };
                    Object.keys({ background: "#F0B400" }).forEach((k) => {
                      e.currentTarget.style[k] = base[k] ?? "";
                    });
                  }}
                  type="submit"
                >
                  {submitting ? "Sending..." : "Request my free audit →"}
                </button>
                <span
                  style={{
                    fontSize: "12.5px",
                    lineHeight: "1.5",
                    color: "#5B6675",
                  }}
                >
                  {
                    "By submitting, you agree a Mindframe specialist may contact you. See our privacy policy."
                  }
                </span>
              </form>
            </>
          )}
          {sent && (
            <>
              <div
                style={{
                  display: "grid",
                  gap: "16px",
                  padding: "24px 0",
                  animation: "mfin .4s ease both",
                }}
              >
                <span
                  style={{
                    width: "52px",
                    height: "52px",
                    borderRadius: "50%",
                    background: "#00BFA6",
                    display: "grid",
                    placeItems: "center",
                    fontSize: "24px",
                    color: "#0A1626",
                  }}
                >
                  {"✓"}
                </span>
                <div
                  style={{
                    font: "500 28px/1.2 'Outfit'",
                    letterSpacing: "-.02em",
                  }}
                >
                  {"Thank you! Your enquiry has been submitted."}
                </div>
                <div
                  style={{
                    fontSize: "16px",
                    lineHeight: "1.6",
                    color: "#4A5565",
                  }}
                >
                  {"Our team will get back to you soon."}
                </div>
                <button
                  onClick={resetForm}
                  style={{
                    justifySelf: "start",
                    padding: "12px 16px",
                    border: "1px solid #D2CEC4",
                    background: "#fff",
                    borderRadius: "6px",
                    font: "500 14px 'Outfit'",
                    cursor: "pointer",
                  }}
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
