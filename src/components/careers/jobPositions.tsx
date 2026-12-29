"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import styles from "./careers.module.scss";
import { jobPositions } from "../helper/utils";
import { ArrowRightIcon } from "../commonComponent/icons";
import { EASE_SIGNATURE } from "../motion/MotionPrimitives";

const JobPositions = () => {
  return (
    <div className={styles.jobsGrid}>
      {jobPositions.map((pos, index) => (
        <motion.article
          key={pos.position}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: 0.5,
            delay: index * 0.05,
            ease: EASE_SIGNATURE,
          }}
          whileHover={{ y: -3 }}
          className={styles.jobCard}
        >
          <div className={styles.jobLeft}>
            <div className={styles.jobIconWrap}>
              <Image
                src={`/assets/images/${pos.logo}.svg`}
                alt=""
                width={30}
                height={30}
              />
            </div>
            <div>
              <h3 className={styles.jobTitle}>{pos.position}</h3>
              <p className={styles.jobMeta}>
                <span className={styles.jobExp}>{pos.experience}</span>
                <span>·</span>
                <span>Vacancy: {pos.vacancy}</span>
                {"type" in pos && (
                  <>
                    <span>·</span>
                    <span>{String(pos.type)}</span>
                  </>
                )}
              </p>
            </div>
          </div>

          <a
            href={`mailto:hr@zenovise.in?subject=${encodeURIComponent(
              `Application for ${pos.position}`
            )}`}
            className={styles.applyBtn}
          >
            <span>Apply Now</span>
            <ArrowRightIcon size={15} />
          </a>
        </motion.article>
      ))}
    </div>
  );
};

export default JobPositions;
