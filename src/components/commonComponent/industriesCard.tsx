"use client";

import React from "react";
import { motion } from "motion/react";
import styles from "./commonComponent.module.scss";
import SpotlightCard from "../motion/SpotlightCard";
import { EASE_SIGNATURE } from "../motion/MotionPrimitives";

interface IIndustriesCardProps {
  index: number;
  title: string;
  subtitle?: string;
  imageSrc?: string;
  circlePosition?: React.CSSProperties;
  borderPosition?: string;
}

function IndustryIcon({ index }: { index: number }) {
  const common = {
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.75,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  switch (index % 6) {
    case 0: // Food & Restaurant
      return (
        <svg {...common}>
          <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
          <path d="M7 2v20" />
          <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
        </svg>
      );
    case 1: // Financial Services
      return (
        <svg {...common}>
          <line x1="3" x2="21" y1="22" y2="22" />
          <line x1="6" x2="6" y1="18" y2="11" />
          <line x1="10" x2="10" y1="18" y2="11" />
          <line x1="14" x2="14" y1="18" y2="11" />
          <line x1="18" x2="18" y1="18" y2="11" />
          <polygon points="12 2 20 7 4 7" />
        </svg>
      );
    case 2: // Healthcare
      return (
        <svg {...common}>
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
          <path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27" />
        </svg>
      );
    case 3: // Retail & eCommerce
      return (
        <svg {...common}>
          <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
          <path d="M3 6h18" />
          <path d="M16 10a4 4 0 0 1-8 0" />
        </svg>
      );
    case 4: // Education & eLearning
      return (
        <svg {...common}>
          <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
          <path d="M6 12v5c3 3 9 3 12 0v-5" />
        </svg>
      );
    default: // Gaming & Interactive
      return (
        <svg {...common}>
          <line x1="6" x2="10" y1="11" y2="11" />
          <line x1="8" x2="8" y1="9" y2="13" />
          <line x1="15" x2="15.01" y1="12" y2="12" />
          <line x1="18" x2="18.01" y1="10" y2="10" />
          <path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z" />
        </svg>
      );
  }
}

const IndustriesCard = ({ index, title, subtitle }: IIndustriesCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: index * 0.05, ease: EASE_SIGNATURE }}
      whileHover={{ y: -4 }}
      style={{ height: "100%" }}
    >
      <SpotlightCard
        className={styles.industryCard}
        spotlightColor="rgba(139, 188, 58, 0.12)"
        style={{ height: "100%" }}
      >
        <div className={styles.industryTopRow}>
          <div className={styles.industryIconBox}>
            <IndustryIcon index={index} />
          </div>
          <span className={styles.industryIdx}>
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <h3 className={styles.industryTitle}>{title}</h3>
        {subtitle && <p className={styles.industrySubtitle}>{subtitle}</p>}
        <div className={styles.industryAccentBar} aria-hidden="true" />
      </SpotlightCard>
    </motion.div>
  );
};

export default IndustriesCard;
