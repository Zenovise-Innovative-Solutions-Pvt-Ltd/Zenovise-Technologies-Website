"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import styles from "./portfolio.module.scss";
import { caseStudiesCategories } from "../helper/utils";
import { EASE_SIGNATURE } from "../motion/MotionPrimitives";
import { ArrowUpRightIcon } from "../commonComponent/icons";

const ExploreCaseSudies = () => {
  const [selectedCategory, setSelectedCategory] = useState(
    caseStudiesCategories[0].category
  );

  const activeData =
    caseStudiesCategories.find((c) => c.category === selectedCategory) ||
    caseStudiesCategories[0];

  return (
    <div className={styles.exploreWrapper}>
      {/* Animated Category Tabs with layoutId pill */}
      <div
        className={styles.tabBar}
        role="tablist"
        aria-label="Filter case studies by category"
      >
        {caseStudiesCategories.map((cat) => {
          const isActive = cat.category === selectedCategory;
          return (
            <button
              key={cat.category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedCategory(cat.category)}
              className={`${styles.tabButton} ${
                isActive ? styles.tabButtonActive : ""
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="portfolio-tab-pill"
                  className={styles.tabPill}
                  transition={{ type: "spring", stiffness: 400, damping: 34 }}
                />
              )}
              <span className={styles.tabText}>{cat.category}</span>
            </button>
          );
        })}
      </div>

      {/* Animated Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedCategory}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.4, ease: EASE_SIGNATURE }}
          className={styles.caseGrid}
        >
          {activeData.items.map((item, idx) => (
            <motion.article
              key={`${selectedCategory}-${item.name}-${idx}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.05,
                ease: EASE_SIGNATURE,
              }}
              whileHover={{ y: -5 }}
              className={styles.caseCard}
            >
              <div className={styles.caseImageWrap}>
                <Image
                  width={520}
                  height={420}
                  src={`/assets/images/${item.imgName}.svg`}
                  alt={item.name}
                  className={styles.caseImage}
                />
              </div>
              <div className={styles.caseMeta}>
                <div>
                  <p className={styles.caseTag}>
                    {"tag" in item ? String(item.tag) : selectedCategory}
                  </p>
                  <h3 className={styles.caseTitle}>{item.name}</h3>
                </div>
                <span className={styles.caseArrow} aria-hidden="true">
                  <ArrowUpRightIcon size={18} />
                </span>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default ExploreCaseSudies;
