"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import styles from "./commonComponent.module.scss";
import { ArrowUpRightIcon, ServiceGlyph } from "./icons";
import SpotlightCard from "../motion/SpotlightCard";
import { EASE_SIGNATURE } from "../motion/MotionPrimitives";

interface IServiceInfoCardProps {
  index: number;
  title: string;
  description: string;
  color: string;
  tag?: string;
  href?: string;
}

const ServiceInfoCard = ({
  title,
  description,
  color,
  index,
  tag,
  href = "/services",
}: IServiceInfoCardProps) => {
  const num = String(index + 1).padStart(2, "0");

  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.62, delay: index * 0.06, ease: EASE_SIGNATURE }}
      whileHover={{ y: -6 }}
      style={{ height: "100%" }}
    >
      <SpotlightCard
        className={styles.serviceCard}
        spotlightColor="rgba(139, 188, 58, 0.18)"
        tiltStrength={4}
        style={{ height: "100%" }}
      >
        <div
          className={styles.serviceCardGlow}
          style={{
            background: `radial-gradient(circle at top right, ${color}88 0%, ${color}00 70%)`,
          }}
          aria-hidden="true"
        />

        <div className={styles.serviceCardTop}>
          <motion.div
            whileHover={{ rotate: -8, scale: 1.08 }}
            transition={{ type: "spring", stiffness: 360, damping: 18 }}
            className={styles.serviceIconBadge}
            style={{ backgroundColor: `${color}66` }}
          >
            <ServiceGlyph index={index} size={22} />
          </motion.div>
          <span className={styles.serviceIndex}>{num}</span>
        </div>

        <div className={styles.serviceCardBody}>
          {tag && <span className={styles.serviceTag}>{tag}</span>}
          <h3 className={styles.serviceTitle}>{title}</h3>
          <p className={styles.serviceDesc}>{description}</p>
        </div>

        <Link href={href} className={styles.serviceFooterLink}>
          <span>Learn more</span>
          <ArrowUpRightIcon size={15} className={styles.serviceArrow} />
        </Link>
      </SpotlightCard>
    </motion.div>
  );
};

export default ServiceInfoCard;
