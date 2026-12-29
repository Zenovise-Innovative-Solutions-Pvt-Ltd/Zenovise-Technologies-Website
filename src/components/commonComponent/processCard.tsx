"use client";

import React from "react";
import { motion } from "motion/react";
import styles from "./commonComponent.module.scss";
import SpotlightCard from "../motion/SpotlightCard";
import { EASE_SIGNATURE } from "../motion/MotionPrimitives";

interface IProcessCardProps {
  index: number;
  title: string;
  description?: string;
  circlePosition?: React.CSSProperties;
  borderPosition?: string;
}

const ProcessCard = ({ index, title, description }: IProcessCardProps) => {
  const stepNum = String(index + 1).padStart(2, "0");

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.58, delay: index * 0.06, ease: EASE_SIGNATURE }}
      whileHover={{ y: -5 }}
      style={{ height: "100%" }}
    >
      <SpotlightCard
        className={styles.processCard}
        spotlightColor="rgba(139, 188, 58, 0.16)"
        tiltStrength={3}
        style={{ height: "100%" }}
      >
        <div className={styles.processTopRow} style={{ position: "relative", zIndex: 1 }}>
          <motion.span
            whileHover={{ scale: 1.1, rotate: -4 }}
            transition={{ type: "spring", stiffness: 360, damping: 18 }}
            className={styles.processStepBadge}
          >
            {stepNum}
          </motion.span>
          <motion.span
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: 0.75,
              delay: 0.15 + index * 0.06,
              ease: EASE_SIGNATURE,
            }}
            style={{ transformOrigin: "left" }}
            className={styles.processLine}
            aria-hidden="true"
          />
        </div>
        <h3 className={styles.processTitle} style={{ position: "relative", zIndex: 1 }}>
          {title}
        </h3>
        {description && (
          <p className={styles.processDesc} style={{ position: "relative", zIndex: 1 }}>
            {description}
          </p>
        )}
      </SpotlightCard>
    </motion.div>
  );
};

export default ProcessCard;
