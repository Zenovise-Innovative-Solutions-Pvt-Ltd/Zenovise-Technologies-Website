"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import styles from "./commonComponent.module.scss";
import { contactUsInfo } from "../helper/utils";
import { ArrowRightIcon, CheckCircleIcon } from "./icons";
import { EASE_SIGNATURE } from "../motion/MotionPrimitives";

const ContactUsSection = ({ showCard }: { showCard?: boolean }) => {
  const [state, setState] = useState({
    name: "",
    email: "",
    companyName: "",
    phoneNumber: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    setState({
      name: "",
      email: "",
      companyName: "",
      phoneNumber: "",
      message: "",
    });
  };

  return (
    <section className={styles.contactRoot}>
      <div className={styles.contactInner}>
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: EASE_SIGNATURE }}
          className={styles.contactLeft}
        >
          {showCard ? (
            <div className={styles.contactCardsStack}>
              {contactUsInfo.map((data, index) => (
                <a
                  key={index}
                  href={data.href}
                  className={styles.contactInfoCard}
                >
                  <div className={styles.contactInfoIcon}>
                    <span className={styles.contactCardIdx}>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div>
                    <p className={styles.contactInfoLabel}>{data.title}</p>
                    <p className={styles.contactInfoValue}>{data.info}</p>
                  </div>
                </a>
              ))}
            </div>
          ) : (
            <div className={styles.contactEditorialPanel}>
              {/* Minimal Architectural Signal Graphic */}
              <svg
                className={styles.contactPanelSvg}
                viewBox="0 0 360 360"
                fill="none"
                aria-hidden="true"
              >
                <circle cx="290" cy="70" r="90" stroke="rgba(139,188,58,0.16)" strokeWidth="1" />
                <circle cx="290" cy="70" r="145" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
                <circle cx="290" cy="70" r="205" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
                <circle cx="290" cy="70" r="265" stroke="rgba(255,255,255,0.035)" strokeWidth="1" />
                <circle cx="290" cy="70" r="5" fill="#8BBC3A" />
                <circle cx="200" cy="70" r="3" fill="rgba(139,188,58,0.55)" />
                <circle cx="195" cy="178" r="3" fill="rgba(255,255,255,0.35)" />
              </svg>

              <div className={styles.panelContent}>
                <span className={styles.panelEyebrow}>Direct Contact</span>
                <h3 className={styles.panelTitle}>
                  Let&apos;s build something built to last.
                </h3>
                <p className={styles.panelDesc}>
                  Share your goals, timeline, or product brief. Our engineering
                  and design leads respond with practical next steps — no sales
                  fluff.
                </p>

                <div className={styles.panelDetails}>
                  <a href="mailto:info@zenovise.in" className={styles.panelRow}>
                    <span className={styles.panelRowIcon}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="4" width="20" height="16" rx="2" />
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                      </svg>
                    </span>
                    <div>
                      <span className={styles.panelRowLabel}>Email</span>
                      <span className={styles.panelRowValue}>info@zenovise.in</span>
                    </div>
                  </a>

                  <a href="tel:+919023031034" className={styles.panelRow}>
                    <span className={styles.panelRowIcon}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                    </span>
                    <div>
                      <span className={styles.panelRowLabel}>Phone</span>
                      <span className={styles.panelRowValue}>(+91) 90230-31034</span>
                    </div>
                  </a>

                  <div className={styles.panelRow}>
                    <span className={styles.panelRowIcon}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                    </span>
                    <div>
                      <span className={styles.panelRowLabel}>Studio</span>
                      <span className={styles.panelRowValue}>
                        Nanpura, Surat, Gujarat 395001
                      </span>
                    </div>
                  </div>
                </div>

                <div className={styles.panelFootNote}>
                  Typical reply within 1 business day · NDA available on request
                </div>
              </div>
            </div>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.06, ease: EASE_SIGNATURE }}
          className={styles.contactRight}
        >
          <span className={styles.contactEyebrow}>Start a Conversation</span>
          <h2 className={styles.contactTitle}>Let&apos;s talk!</h2>
          <p className={styles.contactSubtitle}>
            Tell us about your project right here, or write to us directly at{" "}
            <a href="mailto:info@zenovise.in" className={styles.contactEmailLink}>
              info@zenovise.in
            </a>
          </p>

          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, ease: EASE_SIGNATURE }}
                className={styles.formSuccessBox}
              >
                <div className={styles.successIcon}>
                  <CheckCircleIcon size={28} />
                </div>
                <h3>Message received</h3>
                <p>
                  Thank you for reaching out. A Zenovise specialist will get back
                  to you within one business day.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className={styles.resetFormBtn}
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className={styles.contactForm}
              >
                <div className={styles.formGrid}>
                  <label className={styles.inputGroup}>
                    <span className={styles.inputLabel}>Your Name *</span>
                    <div className={styles.inputBox}>
                      <input
                        value={state.name}
                        onChange={(e) =>
                          setState((p) => ({ ...p, name: e.target.value }))
                        }
                        type="text"
                        placeholder="Jane Doe"
                        required
                      />
                    </div>
                  </label>

                  <label className={styles.inputGroup}>
                    <span className={styles.inputLabel}>Company Name *</span>
                    <div className={styles.inputBox}>
                      <input
                        value={state.companyName}
                        onChange={(e) =>
                          setState((p) => ({ ...p, companyName: e.target.value }))
                        }
                        type="text"
                        placeholder="Acme Inc."
                        required
                      />
                    </div>
                  </label>

                  <label className={styles.inputGroup}>
                    <span className={styles.inputLabel}>Work Email *</span>
                    <div className={styles.inputBox}>
                      <input
                        value={state.email}
                        onChange={(e) =>
                          setState((p) => ({ ...p, email: e.target.value }))
                        }
                        type="email"
                        placeholder="jane@company.com"
                        required
                      />
                    </div>
                  </label>

                  <label className={styles.inputGroup}>
                    <span className={styles.inputLabel}>Phone Number *</span>
                    <div className={styles.inputBox}>
                      <input
                        value={state.phoneNumber}
                        onChange={(e) =>
                          setState((p) => ({ ...p, phoneNumber: e.target.value }))
                        }
                        type="tel"
                        placeholder="+91 90230 31034"
                        required
                      />
                    </div>
                  </label>
                </div>

                <label className={styles.inputGroup}>
                  <span className={styles.inputLabel}>Project Details</span>
                  <div className={`${styles.inputBox} ${styles.textAreaBox}`}>
                    <textarea
                      rows={4}
                      value={state.message}
                      onChange={(e) =>
                        setState((p) => ({ ...p, message: e.target.value }))
                      }
                      placeholder="Share your goals, timeline, and scope..."
                    />
                  </div>
                </label>

                <button type="submit" className={styles.submitBtn}>
                  <span>Send Message</span>
                  <ArrowRightIcon size={17} />
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactUsSection;
