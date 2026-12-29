"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import styles from "./offshoreHire.module.scss";
import { hireFromUsReasons } from "../helper/utils";
import { EASE_SIGNATURE } from "../motion/MotionPrimitives";

const HireFromUsCards = () => {
  return (
    <div className={styles.reasonsGrid}>
      {hireFromUsReasons.map((reason, index) => (
        <motion.article
          key={reason.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: 0.55,
            delay: index * 0.06,
            ease: EASE_SIGNATURE,
          }}
          className={styles.reasonCard}
        >
          <div className={styles.reasonIconWrap}>
            <Image
              src={`/assets/images/${reason.imgName}.svg`}
              alt={reason.title}
              width={56}
              height={56}
            />
          </div>
          <h3 className={styles.reasonTitle}>{reason.title}</h3>
          <p className={styles.reasonDesc}>{reason.subTitle}</p>
        </motion.article>
      ))}
    </div>
  );
};

export default HireFromUsCards;
