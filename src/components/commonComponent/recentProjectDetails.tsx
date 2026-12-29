"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import styles from "./commonComponent.module.scss";
import { ArrowRightIcon } from "./icons";

interface IRecentProjectDetailsProps {
  index?: number;
  total?: number;
  title: string;
  description: string;
  category: string;
  imageSrc: string;
  metrics?: string;
  tags?: string[];
}

const RecentProjectDetails = ({
  index = 0,
  total = 3,
  title,
  description,
  category,
  imageSrc,
  metrics,
  tags = [],
}: IRecentProjectDetailsProps) => {
  return (
    <div className={styles.projectSlideCard}>
      <div className={styles.projectInfoCol}>
        <div className={styles.projectMetaRow}>
          <span className={styles.projectCategoryPill}>{category}</span>
          <span className={styles.projectSlideCount}>
            {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
        </div>

        <h3 className={styles.projectTitle}>{title}</h3>
        <p className={styles.projectDesc}>{description}</p>

        {metrics && (
          <div className={styles.projectMetricBox}>
            <span className={styles.projectMetricDot} aria-hidden="true" />
            <span>{metrics}</span>
          </div>
        )}

        {tags.length > 0 && (
          <div className={styles.projectTagRow}>
            {tags.map((tag) => (
              <span key={tag} className={styles.projectTag}>
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className={styles.projectCtaRow}>
          <Link href="/portfolio" className={styles.projectCtaBtn}>
            <span>Explore Case Study</span>
            <ArrowRightIcon size={16} />
          </Link>
        </div>
      </div>

      <motion.div
        className={styles.projectVisualCol}
        whileHover={{ scale: 1.02 }}
        transition={{ type: "spring", stiffness: 260, damping: 24 }}
      >
        <div className={styles.projectFrame}>
          <Image
            width={520}
            height={440}
            alt={title}
            src={`/assets/images/${imageSrc}.svg`}
            className={styles.projectImage}
            draggable={false}
          />
        </div>
      </motion.div>
    </div>
  );
};

export default RecentProjectDetails;
