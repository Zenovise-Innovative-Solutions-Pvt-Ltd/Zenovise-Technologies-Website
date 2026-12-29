"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import styles from "./offshoreHire.module.scss";
import { ArrowRightIcon, CheckCircleIcon } from "../commonComponent/icons";
import { EASE_SIGNATURE } from "../motion/MotionPrimitives";

const HireUs = () => {
  const [state, setState] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phoneNumber: "",
    developer: "",
    startDuration: "",
    teams_id: "",
    budget: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = event.target;
    setState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    setState({
      first_name: "",
      last_name: "",
      email: "",
      phoneNumber: "",
      developer: "",
      startDuration: "",
      teams_id: "",
      budget: "",
      message: "",
    });
  };

  return (
    <div id="hire-form" className={styles.hireFormCard}>
      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE_SIGNATURE }}
            className={styles.hireSuccess}
          >
            <div className={styles.hireSuccessIcon}>
              <CheckCircleIcon size={28} />
            </div>
            <h3>Request Submitted!</h3>
            <p>
              Our engineering lead will review your requirements and send
              matched developer profiles within 48 hours.
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className={styles.hireResetBtn}
            >
              Submit another request
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="hireForm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            className={styles.hireForm}
          >
            <div className={styles.hireFormGrid}>
              <label className={styles.field}>
                <span>First Name *</span>
                <input
                  name="first_name"
                  value={state.first_name}
                  onChange={handleChange}
                  type="text"
                  placeholder="First name"
                  required
                />
              </label>
              <label className={styles.field}>
                <span>Last Name *</span>
                <input
                  name="last_name"
                  value={state.last_name}
                  onChange={handleChange}
                  type="text"
                  placeholder="Last name"
                  required
                />
              </label>
              <label className={styles.field}>
                <span>Work Email *</span>
                <input
                  name="email"
                  value={state.email}
                  onChange={handleChange}
                  type="email"
                  placeholder="name@company.com"
                  required
                />
              </label>
              <label className={styles.field}>
                <span>Phone Number *</span>
                <input
                  name="phoneNumber"
                  value={state.phoneNumber}
                  onChange={handleChange}
                  type="tel"
                  placeholder="+91 90230 31034"
                  required
                />
              </label>
              <label className={styles.field}>
                <span>Role Needed *</span>
                <select
                  name="developer"
                  value={state.developer}
                  onChange={handleChange}
                  required
                >
                  <option value="" disabled>
                    Select developer role
                  </option>
                  <option value="ReactJs">React.js Developer</option>
                  <option value="NextJs">Next.js Developer</option>
                  <option value="NodeJs">Node.js Developer</option>
                  <option value="Flutter">Flutter Developer</option>
                  <option value="iOS">iOS Developer</option>
                  <option value="Manager">Project Manager</option>
                </select>
              </label>
              <label className={styles.field}>
                <span>Start Timeline *</span>
                <select
                  name="startDuration"
                  value={state.startDuration}
                  onChange={handleChange}
                  required
                >
                  <option value="" disabled>
                    When do you want to start?
                  </option>
                  <option value="Immediately">Immediately</option>
                  <option value="Within 2 weeks">Within 2 weeks</option>
                  <option value="Next month">Next month</option>
                </select>
              </label>
              <label className={styles.field}>
                <span>Teams / Slack ID (Optional)</span>
                <input
                  name="teams_id"
                  value={state.teams_id}
                  onChange={handleChange}
                  type="text"
                  placeholder="Optional"
                />
              </label>
              <label className={styles.field}>
                <span>Estimated Budget *</span>
                <input
                  name="budget"
                  value={state.budget}
                  onChange={handleChange}
                  type="text"
                  placeholder="e.g. $3k–$8k / month"
                  required
                />
              </label>
            </div>

            <label className={styles.field}>
              <span>Project Brief</span>
              <textarea
                name="message"
                rows={4}
                value={state.message}
                onChange={handleChange}
                placeholder="Tell us about your product, tech stack, and goals..."
              />
            </label>

            <button type="submit" className={styles.hireSubmitBtn}>
              <span>Request Developer Profiles</span>
              <ArrowRightIcon size={17} />
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
};

export default HireUs;
