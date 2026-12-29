"use client";

import React from "react";
import { motion } from "motion/react";
import styles from "./DpiitRecognitionSection.module.scss";
import { CheckCircleIcon } from "./icons";
import { EASE_SIGNATURE } from "../motion/MotionPrimitives";

const CREDENTIALS = [
  "Recognized by DPIIT, Ministry of Commerce & Industry",
  "Officially registered under #startupindia initiative",
  "Private Limited entity — Zenovise Innovative Solutions Pvt. Ltd.",
];

export default function DpiitRecognitionSection() {
  return (
    <section
      className={styles.sectionRoot}
      aria-label="DPIIT Startup Recognition"
    >
      <div className={styles.inner}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: EASE_SIGNATURE }}
          className={styles.card}
        >
          {/* Tasteful minimal tricolor top hairline */}
          <div className={styles.tricolorBar} aria-hidden="true">
            <span className={styles.saffron} />
            <span className={styles.white} />
            <span className={styles.green} />
          </div>

          <div className={styles.grid}>
            {/* Left Copy */}
            <div className={styles.copyCol}>
              <div className={styles.eyebrowRow}>
                <span className={styles.startupHash}>#startupindia</span>
                <span className={styles.eyebrowSep}>·</span>
                <span className={styles.eyebrowLabel}>
                  Government of India Recognized
                </span>
              </div>

              <h2 className={styles.title}>
                DPIIT Recognized Technology Startup
              </h2>

              <p className={styles.desc}>
                Zenovise Innovative Solutions Pvt. Ltd. holds an official
                Certificate of Recognition from the Department for Promotion of
                Industry and Internal Trade (DPIIT), Ministry of Commerce &amp;
                Industry, Government of India.
              </p>

              <ul className={styles.points}>
                {CREDENTIALS.map((item) => (
                  <li key={item}>
                    <CheckCircleIcon size={17} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Framed Official Recognition Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: 0.1, ease: EASE_SIGNATURE }}
              className={styles.certWrap}
            >
              <div className={styles.certFrame}>
                <div className={styles.certTopAccent} aria-hidden="true">
                  <span className={styles.saffron} />
                  <span className={styles.white} />
                  <span className={styles.green} />
                </div>

                <div className={styles.certHeader}>
                  <span className={styles.certBrand}>
                    #startup
                    <span className={styles.certBrandIndia}>india</span>
                  </span>
                  <span className={styles.verifiedTag}>
                    <CheckCircleIcon size={13} />
                    <span>Verified</span>
                  </span>
                </div>

                <div className={styles.certDivider} />

                <p className={styles.certKicker}>Certificate of Recognition</p>
                <p className={styles.certEntity}>
                  Zenovise Innovative Solutions Pvt. Ltd.
                </p>
                <p className={styles.certBody}>
                  Recognized as a Startup by the Department for Promotion of
                  Industry and Internal Trade (DPIIT), Government of India.
                </p>

                <div className={styles.certFooter}>
                  <div>
                    <span className={styles.certMetaLabel}>Ministry</span>
                    <span className={styles.certMetaValue}>
                      Commerce &amp; Industry
                    </span>
                  </div>
                  <div className={styles.certMetaRight}>
                    <span className={styles.certMetaLabel}>Location</span>
                    <span className={styles.certMetaValue}>
                      Surat, Gujarat, IN
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
