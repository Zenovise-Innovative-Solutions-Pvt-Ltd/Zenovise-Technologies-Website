"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import styles from "./aboutUs.module.scss";
import { aboutUsValuesItem } from "../helper/utils";
import { EASE_SIGNATURE } from "../motion/MotionPrimitives";

const CORE_PILLARS = [
  "Attitude",
  "Transparency",
  "Excellence",
  "Professionalism",
  "Integrity",
];

const AboutUsValues = () => {
  return (
    <div className={styles.valuesStack}>
      {aboutUsValuesItem.map((value, index) => {
        const isReversed = value.position === "right";
        return (
          <motion.article
            key={value.title}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.65,
              delay: index * 0.08,
              ease: EASE_SIGNATURE,
            }}
            className={`${styles.valueRow} ${
              isReversed ? styles.valueRowReversed : ""
            }`}
          >
            <div className={styles.valueImageBox}>
              <Image
                width={200}
                height={180}
                src={`/assets/images/${value.imgName}.svg`}
                alt={value.title}
              />
            </div>

            <div className={styles.valueContent}>
              <span className={styles.valueIndex}>
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className={styles.valueTitle}>{value.title}</h3>
              <p className={styles.valueDesc}>{value.description}</p>

              {value.title === "Core Values" && (
                <div className={styles.pillarTags}>
                  {CORE_PILLARS.map((pillar) => (
                    <span key={pillar} className={styles.pillarTag}>
                      {pillar}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </motion.article>
        );
      })}
    </div>
  );
};

export default AboutUsValues;
