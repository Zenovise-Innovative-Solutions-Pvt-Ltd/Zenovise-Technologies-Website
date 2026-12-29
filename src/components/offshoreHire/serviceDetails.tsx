"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import styles from "./offshoreHire.module.scss";
import { EASE_SIGNATURE } from "../motion/MotionPrimitives";

const DETAILS = [
  "Industry-driven custom web and mobile application engineering that meets global performance benchmarks.",
  "Modern design systems and human-centered interfaces crafted for clarity, elegance, and effortless usability.",
  "Interactive feature-rich UI design paired with 2D/3D experiences for engaging digital products and games.",
  "End-to-end digital transformation that boosts search visibility, qualified traffic, and recurring revenue.",
  "Scalable, cross-platform mobile applications engineered to break geographical barriers and deliver measurable ROI.",
];

const ServiceDetails = () => {
  return (
    <div className={styles.detailsLayout}>
      <div className={styles.detailsList}>
        {DETAILS.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.52,
              delay: idx * 0.06,
              ease: EASE_SIGNATURE,
            }}
            whileHover={{ x: 4 }}
            className={styles.detailItem}
          >
            <span className={styles.detailNum}>
              {String(idx + 1).padStart(2, "0")}
            </span>
            <p>{item}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 16 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: EASE_SIGNATURE }}
        className={styles.detailsVisual}
      >
        <div className={styles.detailsSvgStage}>
          <motion.div
            className={styles.detailsAmbientGlow}
            aria-hidden="true"
            animate={{ scale: [0.95, 1.05, 0.95], opacity: [0.45, 0.75, 0.45] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className={styles.detailsImgFloat}
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <Image
              src="/assets/images/service-details.svg"
              alt="Zenovise offshore engineering capabilities"
              width={420}
              height={420}
              className={styles.detailsImg}
            />
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default ServiceDetails;
