"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import styles from "./commonComponent.module.scss";
import { EASE_SIGNATURE } from "../motion/MotionPrimitives";

const GlobalPresenceCard = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 20 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, ease: EASE_SIGNATURE }}
      className={styles.globalCard}
    >
      <div className={styles.globalCardAccent} aria-hidden="true" />
      <Image
        width={68}
        height={68}
        src="/assets/images/india-badge.svg"
        alt="India Headquarters"
      />
      <h3 className={styles.globalCardTitle}>India</h3>
      <p className={styles.globalCardSubtitle}>
        Nanpura, Surat, Gujarat 395001
      </p>
      <span className={styles.globalCardBadge}>Global Delivery Center</span>
    </motion.div>
  );
};

export default GlobalPresenceCard;
