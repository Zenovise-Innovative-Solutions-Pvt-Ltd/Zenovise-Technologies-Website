"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import styles from "./commonComponent.module.scss";
import { ArrowRightIcon, CheckCircleIcon } from "./icons";
import { EASE_SIGNATURE } from "../motion/MotionPrimitives";

const PERKS = [
  "NDA & full IP ownership",
  "Flexible hourly, monthly & full-time models",
  "Onboard vetted engineers within 48 hours",
];

const HireDeveloperSection = () => {
  return (
    <section className={styles.hireBannerRoot}>
      <motion.div
        className={styles.hireBannerGlow}
        aria-hidden="true"
        animate={{ scale: [1, 1.15, 1], opacity: [0.85, 1, 0.85] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className={styles.hireBannerGrid} aria-hidden="true" />

      <div className={styles.hireBannerInner}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: EASE_SIGNATURE }}
          className={styles.hireBannerContent}
        >
          <span className={styles.hireEyebrow}>Dedicated Engineering Teams</span>
          <h2 className={styles.hireTitle}>Hire Dedicated Developers</h2>
          <p className={styles.hireDesc}>
            Extend your product team with vetted designers and full-stack
            developers fluent in React, Next.js, Node, Flutter, and cloud
            infrastructure. Built for speed, transparency, and lasting craft.
          </p>

          <ul className={styles.hirePerks}>
            {PERKS.map((perk, idx) => (
              <motion.li
                key={perk}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: 0.15 + idx * 0.08,
                  ease: EASE_SIGNATURE,
                }}
              >
                <CheckCircleIcon size={17} />
                <span>{perk}</span>
              </motion.li>
            ))}
          </ul>

          <div className={styles.hireActions}>
            <motion.div whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.97 }}>
              <Link href="/offshore-hire" className={styles.hirePrimaryBtn}>
                <span>Hire Now</span>
                <ArrowRightIcon size={17} />
              </Link>
            </motion.div>
            <motion.a
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              href="https://meet.brevo.com/zenovise-technologies/30-minute-meeting"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.hireSecondaryBtn}
            >
              Book a Consultation
            </motion.a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.1, ease: EASE_SIGNATURE }}
          className={styles.hireVisual}
          style={{ position: "relative" }}
        >
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <Image
              src="/assets/images/dedicated-developer.svg"
              alt="Hire dedicated software developers at Zenovise"
              width={440}
              height={380}
            />
          </motion.div>

          {/* Subtle floating glass status badges */}
          <motion.div
            className={styles.hireFloatingChipTop}
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className={styles.hireChipDot} />
            <span>48h Onboarding</span>
          </motion.div>

          <motion.div
            className={styles.hireFloatingChipBottom}
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 5.4, repeat: Infinity, ease: "easeInOut" }}
          >
            <CheckCircleIcon size={14} />
            <span>100% NDA Protected</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HireDeveloperSection;
