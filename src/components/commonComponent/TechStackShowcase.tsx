"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import styles from "./TechStackShowcase.module.scss";
import SpotlightCard from "../motion/SpotlightCard";
import { EASE_SIGNATURE } from "../motion/MotionPrimitives";

interface TechItem {
  name: string;
  category: string;
  note: string;
  ring: 1 | 2 | 3;
  angle: number; // initial angle in degrees
  color: string;
}

const TECH_CATEGORIES = [
  "All",
  "Frontend",
  "Backend",
  "Mobile",
  "Design & Growth",
  "Cloud & Data",
];

const TECH_ITEMS: TechItem[] = [
  // Ring 1 (Inner — Core)
  {
    name: "React",
    category: "Frontend",
    note: "Component-driven web interfaces",
    ring: 1,
    angle: 225,
    color: "#0EA5E9",
  },
  {
    name: "Next.js",
    category: "Frontend",
    note: "SSR, App Router & Edge SEO",
    ring: 1,
    angle: 45,
    color: "#0C1926",
  },
  {
    name: "Figma",
    category: "Design & Growth",
    note: "Design systems & prototypes",
    ring: 1,
    angle: 135,
    color: "#8BBC3A",
  },
  {
    name: "TypeScript",
    category: "Frontend",
    note: "End-to-end type safety",
    ring: 1,
    angle: 315,
    color: "#3178C6",
  },
  // Ring 2 (Middle — Backend & Mobile)
  {
    name: "Node.js",
    category: "Backend",
    note: "Scalable APIs & microservices",
    ring: 2,
    angle: 0,
    color: "#68A063",
  },
  {
    name: "Flutter",
    category: "Mobile",
    note: "Cross-platform iOS & Android",
    ring: 2,
    angle: 90,
    color: "#027DFD",
  },
  {
    name: "Python",
    category: "Backend",
    note: "Automation & AI integrations",
    ring: 2,
    angle: 180,
    color: "#3776AB",
  },
  {
    name: "React Native",
    category: "Mobile",
    note: "Native feel, single codebase",
    ring: 2,
    angle: 270,
    color: "#082349",
  },
  // Ring 3 (Outer — Cloud, Data & Commerce)
  {
    name: "AWS",
    category: "Cloud & Data",
    note: "Cloud infrastructure & scaling",
    ring: 3,
    angle: 30,
    color: "#F59E0B",
  },
  {
    name: "PostgreSQL",
    category: "Cloud & Data",
    note: "Reliable relational storage",
    ring: 3,
    angle: 120,
    color: "#336791",
  },
  {
    name: "Shopify",
    category: "Design & Growth",
    note: "High-converting eCommerce",
    ring: 3,
    angle: 210,
    color: "#7FAC38",
  },
  {
    name: "MongoDB",
    category: "Cloud & Data",
    note: "Flexible document databases",
    ring: 3,
    angle: 300,
    color: "#16A34A",
  },
];

function TechLogo({ name, color }: { name: string; color: string }) {
  switch (name) {
    case "React":
    case "React Native":
      return (
        <svg viewBox="0 0 32 32" width="26" height="26" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="2.6" fill={color} />
          <ellipse cx="16" cy="16" rx="12" ry="4.6" stroke={color} strokeWidth="1.8" />
          <ellipse
            cx="16"
            cy="16"
            rx="12"
            ry="4.6"
            stroke={color}
            strokeWidth="1.8"
            transform="rotate(60 16 16)"
          />
          <ellipse
            cx="16"
            cy="16"
            rx="12"
            ry="4.6"
            stroke={color}
            strokeWidth="1.8"
            transform="rotate(120 16 16)"
          />
        </svg>
      );
    case "Next.js":
      return (
        <svg viewBox="0 0 32 32" width="26" height="26" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="13" fill={color} />
          <path d="M11 22V10l12 14" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M21 10v7" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case "TypeScript":
      return (
        <svg viewBox="0 0 32 32" width="26" height="26" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="24" height="24" rx="5" fill={color} />
          <text x="16" y="21.5" textAnchor="middle" fill="#fff" fontSize="11.5" fontWeight="800" fontFamily="sans-serif">
            TS
          </text>
        </svg>
      );
    case "Figma":
      return (
        <svg viewBox="0 0 32 32" width="24" height="24" fill="none" aria-hidden="true">
          <path d="M12 16a4 4 0 1 1 0-8h4v8h-4z" fill="#F24E1E" />
          <path d="M16 8h4a4 4 0 1 1 0 8h-4V8z" fill="#FF7262" />
          <path d="M20 20a4 4 0 1 1-8 0 4 4 0 0 1 8 0z" fill="#1ABCFE" />
          <path d="M8 24a4 4 0 0 1 4-4h4v4a4 4 0 1 1-8 0z" fill="#0ACF83" />
          <path d="M8 16a4 4 0 0 1 4-4h4v8h-4a4 4 0 0 1-4-4z" fill="#A259FF" />
        </svg>
      );
    case "Node.js":
      return (
        <svg viewBox="0 0 32 32" width="26" height="26" fill="none" aria-hidden="true">
          <path
            d="M16 4 26.4 10v12L16 28 5.6 22V10L16 4z"
            fill={`${color}22`}
            stroke={color}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <text x="16" y="20" textAnchor="middle" fill={color} fontSize="9.5" fontWeight="800" fontFamily="sans-serif">
            JS
          </text>
        </svg>
      );
    case "Flutter":
      return (
        <svg viewBox="0 0 32 32" width="24" height="24" fill="none" aria-hidden="true">
          <path d="M18.5 4 7 15.5l3.6 3.6L25.7 4h-7.2z" fill="#54C5F8" />
          <path d="m18.5 15.5-6.2 6.2L16 25.4l2.5 2.6h7.2l-6.2-6.3 6.2-6.2h-7.2z" fill={color} />
          <path d="m12.3 21.7 3.7 3.7 3.5-3.7-3.5-3.5-3.7 3.5z" fill="#01579B" />
        </svg>
      );
    case "Python":
      return (
        <svg viewBox="0 0 32 32" width="25" height="25" fill="none" aria-hidden="true">
          <path d="M16 5c-4.5 0-4.2 2-4.2 2v3h4.3v1H9.5S6 10.6 6 15.5s3.1 4.6 3.1 4.6H11v-2.4s-.1-3.1 3-3.1h4.9s2.7 0 2.7-2.6V7.7S22 5 16 5z" fill="#3776AB" />
          <path d="M16 27c4.5 0 4.2-2 4.2-2v-3h-4.3v-1h6.6S26 21.4 26 16.5s-3.1-4.6-3.1-4.6H21v2.4s.1 3.1-3 3.1h-4.9s-2.7 0-2.7 2.6v4.3S10 27 16 27z" fill="#FFD43B" />
          <circle cx="13.5" cy="8.2" r="1" fill="#fff" />
          <circle cx="18.5" cy="23.8" r="1" fill="#fff" />
        </svg>
      );
    case "AWS":
      return (
        <svg viewBox="0 0 32 32" width="26" height="26" fill="none" aria-hidden="true">
          <text x="16" y="16.5" textAnchor="middle" fill="#0C1926" fontSize="9.5" fontWeight="800" fontFamily="sans-serif">
            aws
          </text>
          <path d="M7 20.5c5.2 3.8 12.8 3.8 18 0" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M22.5 19.6l3.1.3-1.2 2.9" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "PostgreSQL":
      return (
        <svg viewBox="0 0 32 32" width="25" height="25" fill="none" aria-hidden="true">
          <ellipse cx="16" cy="9" rx="9" ry="4" stroke={color} strokeWidth="2" fill={`${color}1F`} />
          <path d="M7 9v14c0 2.2 4 4 9 4s9-1.8 9-4V9" stroke={color} strokeWidth="2" />
          <path d="M7 16c0 2.2 4 4 9 4s9-1.8 9-4" stroke={color} strokeWidth="2" />
        </svg>
      );
    case "Shopify":
      return (
        <svg viewBox="0 0 32 32" width="25" height="25" fill="none" aria-hidden="true">
          <path d="M9 11h14l1.5 15H7.5L9 11z" fill={color} rx="2" />
          <path d="M12.5 11V9a3.5 3.5 0 0 1 7 0v2" stroke="#0C1926" strokeWidth="2" strokeLinecap="round" />
          <text x="16" y="22.5" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="800" fontFamily="sans-serif">
            S
          </text>
        </svg>
      );
    default: // MongoDB
      return (
        <svg viewBox="0 0 32 32" width="24" height="24" fill="none" aria-hidden="true">
          <path
            d="M16 4c3.6 4.8 6.5 9.2 6.5 14 0 4.2-2.6 7.4-6.5 9-3.9-1.6-6.5-4.8-6.5-9 0-4.8 2.9-9.2 6.5-14z"
            fill={color}
          />
          <path d="M16 11v17" stroke="#E4F2CA" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
  }
}

interface TechStackShowcaseProps {
  compact?: boolean;
}

export default function TechStackShowcase({
  compact = false,
}: TechStackShowcaseProps) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [hoveredTech, setHoveredTech] = useState<TechItem | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  const ring1 = TECH_ITEMS.filter((t) => t.ring === 1);
  const ring2 = TECH_ITEMS.filter((t) => t.ring === 2);
  const ring3 = TECH_ITEMS.filter((t) => t.ring === 3);

  const filtered =
    activeCategory === "All"
      ? TECH_ITEMS
      : TECH_ITEMS.filter((item) => item.category === activeCategory);

  const isHighlighted = (item: TechItem) =>
    activeCategory === "All" || item.category === activeCategory;

  const renderOrbitRing = (
    items: TechItem[],
    ringClass: string,
    spinClass: string,
    counterSpinClass: string
  ) => (
    <div className={`${styles.orbitRing} ${ringClass}`} aria-hidden="false">
      <div
        className={`${styles.orbitSpinner} ${spinClass} ${
          isPaused ? styles.orbitPaused : ""
        }`}
      >
        {items.map((item) => {
          const rad = (item.angle * Math.PI) / 180;
          const xPct = 50 + 50 * Math.cos(rad);
          const yPct = 50 + 50 * Math.sin(rad);
          const active = hoveredTech?.name === item.name;
          const highlighted = isHighlighted(item);

          return (
            <div
              key={item.name}
              className={styles.orbitNodeAnchor}
              style={{ left: `${xPct}%`, top: `${yPct}%` }}
            >
              <div
                className={`${styles.orbitCounter} ${counterSpinClass} ${
                  isPaused ? styles.orbitPaused : ""
                }`}
              >
                <motion.button
                  type="button"
                  onMouseEnter={() => {
                    setHoveredTech(item);
                    setIsPaused(true);
                  }}
                  onMouseLeave={() => {
                    setHoveredTech(null);
                    setIsPaused(false);
                  }}
                  onFocus={() => {
                    setHoveredTech(item);
                    setIsPaused(true);
                  }}
                  onBlur={() => {
                    setHoveredTech(null);
                    setIsPaused(false);
                  }}
                  whileHover={{ scale: 1.18 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ type: "spring", stiffness: 380, damping: 20 }}
                  className={`${styles.nodeBadge} ${
                    active ? styles.nodeBadgeActive : ""
                  } ${!highlighted ? styles.nodeBadgeDimmed : ""}`}
                  aria-label={`${item.name} — ${item.note}`}
                  title={item.name}
                >
                  <TechLogo name={item.name} color={item.color} />
                </motion.button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className={styles.wrapper}>
      {/* Concentric Orbital Radar Showcase */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.85, ease: EASE_SIGNATURE }}
        className={styles.orbitCard}
      >
        <div className={styles.orbitAmbientGlow} aria-hidden="true" />

        <div className={styles.orbitStage}>
          {/* Decorative outer faint ring */}
          <div className={`${styles.orbitRing} ${styles.ringOuterGhost}`} aria-hidden="true" />

          {/* Active Interactive Rings */}
          {renderOrbitRing(ring3, styles.ring3, styles.spinSlowRight, styles.counterSlowRight)}
          {renderOrbitRing(ring2, styles.ring2, styles.spinMedLeft, styles.counterMedLeft)}
          {renderOrbitRing(ring1, styles.ring1, styles.spinFastRight, styles.counterFastRight)}

          {/* Crisp Center Zenovise Hub */}
          <motion.div
            className={styles.centerHub}
            animate={{ scale: [1, 1.035, 1] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className={styles.centerHubRing} aria-hidden="true" />
            <div className={styles.centerHubInner}>
              <Image
                src="/assets/logos/favicon.svg"
                width={42}
                height={42}
                alt="Zenovise"
                className={styles.centerLogo}
              />
            </div>
          </motion.div>
        </div>

        {/* Live Interactive Tooltip Pill */}
        <div className={styles.activeInfoSlot}>
          <AnimatePresence mode="wait">
            {hoveredTech ? (
              <motion.div
                key={hoveredTech.name}
                initial={{ opacity: 0, y: 10, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.96 }}
                transition={{ duration: 0.24, ease: EASE_SIGNATURE }}
                className={styles.activeInfoPill}
              >
                <span
                  className={styles.activeInfoDot}
                  style={{ backgroundColor: hoveredTech.color }}
                />
                <span className={styles.activeInfoName}>{hoveredTech.name}</span>
                <span className={styles.activeInfoSep}>·</span>
                <span className={styles.activeInfoNote}>{hoveredTech.note}</span>
              </motion.div>
            ) : (
              <motion.div
                key="hint"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className={styles.hintPill}
              >
                <span className={styles.hintDot} />
                <span>Hover any orbiting technology to explore</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Interactive Filter Tabs + Spotlight Grid (full mode on /services) */}
      {!compact && (
        <>
          <div
            className={styles.filterBar}
            role="tablist"
            aria-label="Filter technology stack"
          >
            {TECH_CATEGORIES.map((cat) => {
              const isActive = cat === activeCategory;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat)}
                  className={`${styles.filterTab} ${
                    isActive ? styles.filterTabActive : ""
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="tech-filter-pill"
                      className={styles.filterPill}
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                    />
                  )}
                  <span className={styles.filterText}>{cat}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: EASE_SIGNATURE }}
              className={styles.techGrid}
            >
              {filtered.map((item, idx) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 18, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    duration: 0.42,
                    delay: idx * 0.035,
                    ease: EASE_SIGNATURE,
                  }}
                >
                  <SpotlightCard
                    className={styles.techCard}
                    spotlightColor="rgba(139, 188, 58, 0.2)"
                    tiltStrength={4}
                  >
                    <div className={styles.techCardInner}>
                      <div className={styles.techCardTop}>
                        <div className={styles.techIconSquare}>
                          <TechLogo name={item.name} color={item.color} />
                        </div>
                        <span className={styles.techCatTag}>
                          {item.category}
                        </span>
                      </div>
                      <h3 className={styles.techName}>{item.name}</h3>
                      <p className={styles.techNote}>{item.note}</p>
                    </div>
                  </SpotlightCard>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </>
      )}
    </div>
  );
}
