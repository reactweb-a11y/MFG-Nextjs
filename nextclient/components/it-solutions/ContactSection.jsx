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

export default function ITContactPage({ home = false }) {
  const [intents, setIntents] = useState([]);
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const inFlight = useRef(false);

  const toggleIntent = (label) => {
    setIntents((prev) => prev.includes(label)
      ? prev.filter((item) => item !== label)
      : [...prev, label]);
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
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        }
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
        <div
          style={
            home
              ? undefined
              : {
                  paddingTop: "clamp(32px,6vw,72px)",
                  paddingBottom: "clamp(32px,6vw,72px)",
                }
          }
        >
          <section
            id={"contact"}
            style={{ padding: "0 clamp(18px,4vw,32px) clamp(56px,9vw,100px)" }}
          >
            <div
              style={{
                maxWidth: "1320px",
                margin: "0 auto",
                background: "#fff",
                border: "1px solid #E1E7F3",
                borderRadius: "18px",
                overflow: "hidden",
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit,minmax(min(100%,440px),1fr))",
              }}
            >
              <div
                style={{
                  background: "#0B1220",
                  color: "#fff",
                  padding: "clamp(28px,5vw,56px)",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <img
                  src={"/assets/mf-icon.png"}
                  alt={""}
                  style={{
                    position: "absolute",
                    right: "-60px",
                    bottom: "-60px",
                    width: "320px",
                    opacity: ".16",
                  }}
                  onError={(e) => {
                    e.currentTarget.style.visibility = "hidden";
                  }}
                />
                <h2
                  style={{
                    position: "relative",
                    font: "800 clamp(34px,3.6vw,52px)/1.05 'Outfit'",
                    letterSpacing: "-.035em",
                    margin: "0",
                    textWrap: "balance",
                  }}
                >
                  {"Have an RFP, an RFI, or a hard problem?"}
                </h2>
                <p
                  style={{
                    position: "relative",
                    fontSize: "18px",
                    lineHeight: "1.6",
                    color: "rgba(255,255,255,.75)",
                    margin: "18px 0 28px",
                    maxWidth: "420px",
                  }}
                >
                  {"A solutions architect replies within one business day."}
                </p>
                <div
                  style={{
                    position: "relative",
                    display: "grid",
                    gap: "10px",
                    font: "500 14px 'IBM Plex Mono'",
                    color: "rgba(255,255,255,.8)",
                  }}
                >
                  <span>{"+1 (925) 205 8356"}</span>
                  <span>{"San Ramon, CA · Tempe, AZ · Mumbai"}</span>
                </div>
              </div>
              <div
                style={{
                  padding: "clamp(24px,4vw,44px)",
                  display: "grid",
                  gap: "16px",
                  alignContent: "start",
                }}
              >
                {!sent && (
                  <>
                    <form onSubmit={handleSubmit} style={{ display: "grid", gap: "16px" }}> 
                      <div
                        style={{
                          display: "flex",
                          flexWrap: "wrap",
                          gap: "8px",
                        }}
                      >
                        {intentOptions.map((label) => {
                          const selected = intents.includes(label);
                          return (
                            <button
                              key={label}
                              type="button"
                              aria-pressed={selected}
                              onClick={() => toggleIntent(label)}
                              disabled={submitting}
                              style={{
                                padding: "10px 15px",
                                borderRadius: "999px",
                                font: "600 14px 'Outfit'",
                                cursor: "pointer",
                                border: `1.5px solid ${selected ? "#0D5BD7" : "#E1E7F3"}`,
                                background: selected ? "#0D5BD7" : "#F5F7FC",
                                color: selected ? "#fff" : "#0B1220",
                              }}
                            >
                              {label}
                            </button>
                          );
                        })}
                      </div>
                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns:
                            "repeat(auto-fit,minmax(min(100%,180px),1fr))",
                          gap: "12px",
                        }}
                      >
                        <input
                          name="name" required maxLength={120} autoComplete="name"
                          aria-label="Name"
                          placeholder={"Name"}
                          style={{
                            padding: "15px",
                            border: "1.5px solid #E1E7F3",
                            borderRadius: "12px",
                            font: "400 15.5px 'Outfit'",
                            background: "#F5F7FC",
                            minWidth: "0",
                          }}
                        />
                        <input
                          name="company" maxLength={200} autoComplete="organization"
                          aria-label="Agency / Company"
                          placeholder={"Agency / Company"}
                          style={{
                            padding: "15px",
                            border: "1.5px solid #E1E7F3",
                            borderRadius: "12px",
                            font: "400 15.5px 'Outfit'",
                            background: "#F5F7FC",
                            minWidth: "0",
                          }}
                        />
                      </div>
                      <input
                        name="email" type="email" required maxLength={254} autoComplete="email"
                          aria-label="Work email (.gov welcome)"
                          placeholder={"Work email (.gov welcome)"}
                        style={{
                          padding: "15px",
                          border: "1.5px solid #E1E7F3",
                          borderRadius: "12px",
                          font: "400 15.5px 'Outfit'",
                          background: "#F5F7FC",
                        }}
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
                        style={{
                          padding: "15px",
                          border: "1.5px solid #E1E7F3",
                          borderRadius: "12px",
                          font: "400 15.5px/1.5 'Outfit'",
                          background: "#F5F7FC",
                          resize: "vertical",
                        }}
                      ></textarea>
                      {formError && (
                        <p role="alert" style={{ color: "#B42318", margin: 0 }}>
                          {formError}
                        </p>
                      )}
                      <button
                        disabled={submitting}
                        style={{
                          padding: "17px",
                          background: "#0D5BD7",
                          color: "#fff",
                          border: "0",
                          borderRadius: "12px",
                          font: "600 16.5px 'Outfit'",
                          cursor: "pointer",
                          boxShadow: "0 12px 26px rgba(13,91,215,.3)",
                        }}
                        onMouseEnter={(e) =>
                          Object.assign(e.currentTarget.style, {
                            background: "#0A4BB5",
                          })
                        }
                        onMouseLeave={(e) => {
                          const base = {
                            padding: "17px",
                            background: "#0D5BD7",
                            color: "#fff",
                            border: "0",
                            borderRadius: "12px",
                            font: "600 16.5px 'Outfit'",
                            cursor: "pointer",
                            boxShadow: "0 12px 26px rgba(13,91,215,.3)",
                          };
                          Object.keys({ background: "#0A4BB5" }).forEach(
                            (k) => {
                              e.currentTarget.style[k] = base[k] ?? "";
                            },
                          );
                        }}
                        type="submit"
                      >
                        {submitting ? "Sending..." : "Request a technical briefing →"}
                      </button>
                    </form>
                  </>
                )}
                {sent && (
                  <>
                    <div
                      style={{
                        display: "grid",
                        gap: "14px",
                        padding: "30px 0",
                        animation: "itIn .4s ease both",
                      }}
                    >
                      <span
                        style={{
                          width: "54px",
                          height: "54px",
                          borderRadius: "16px",
                          background: "#00BFA6",
                          display: "grid",
                          placeItems: "center",
                          fontSize: "24px",
                          color: "#0B1220",
                        }}
                      >
                        {"✓"}
                      </span>
                      <div style={{ font: "700 28px 'Outfit'" }}>
                        {"Thank you! Your request has been submitted."}
                      </div>
                      <div style={{ fontSize: "16px", color: "#4A5565" }}>
                        {
                          "Our solutions team will get back to you soon."
                        }
                      </div>
                      <button
                        onClick={resetForm}
                        style={{
                          justifySelf: "start",
                          padding: "11px 16px",
                          border: "1.5px solid #D5DDEC",
                          background: "#fff",
                          borderRadius: "10px",
                          font: "600 14px 'Outfit'",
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
            </div>
          </section>
        </div>
      </>
    );
}
