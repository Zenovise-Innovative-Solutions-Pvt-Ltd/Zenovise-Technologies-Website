"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import styles from "./offshoreHire.module.scss";
import { hireDeveloperPositions } from "../helper/utils";
import { ArrowRightIcon } from "../commonComponent/icons";
import { EASE_SIGNATURE } from "../motion/MotionPrimitives";

const HireDeveloper = () => {
  return (
    <div className={styles.rolesGrid}>
      {hireDeveloperPositions.map((pos, index) => (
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
          className={styles.roleCard}
        >
          <div className={styles.roleLeft}>
            <div className={styles.roleIconWrap}>
              <Image
                src={`/assets/images/${pos.logo}.svg`}
                alt=""
                width={28}
                height={28}
              />
            </div>
            <div>
              <h3 className={styles.roleTitle}>{pos.position}</h3>
              {"stack" in pos && (
                <p className={styles.roleStack}>{String(pos.stack)}</p>
              )}
            </div>
          </div>

          <a href="#hire-form" className={styles.hireRoleBtn}>
            <span>Hire Now</span>
            <ArrowRightIcon size={15} />
          </a>
        </motion.article>
      ))}
    </div>
  );
};

export default HireDeveloper;
