"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import styles from "./offshoreHire.module.scss";
import { processFollowSteps } from "../helper/utils";
import { EASE_SIGNATURE } from "../motion/MotionPrimitives";

const ProcessFollow = () => {
  return (
    <div className={styles.stepsGrid}>
      {processFollowSteps.map((step, index) => (
        <motion.article
          key={step.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: 0.55,
            delay: index * 0.06,
            ease: EASE_SIGNATURE,
          }}
          className={styles.stepCard}
        >
          <span className={styles.stepNum}>
            {String(index + 1).padStart(2, "0")}
          </span>
          <Image
            width={110}
            height={110}
            src={`/assets/images/${step.imgName}.svg`}
            alt={step.title}
          />
          <h3 className={styles.stepTitle}>{step.title}</h3>
          <p className={styles.stepDesc}>{step.subTitle}</p>
        </motion.article>
      ))}
    </div>
  );
};

export default ProcessFollow;
