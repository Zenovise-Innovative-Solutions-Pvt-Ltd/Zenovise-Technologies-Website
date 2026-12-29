"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "motion/react";
import styles from "./heroSection.module.scss";
import {
  AnimatedCounter,
  EASE_SIGNATURE,
  ScrollProgressBar,
} from "../motion/MotionPrimitives";
import SpotlightCard from "../motion/SpotlightCard";
import { ArrowRightIcon, ArrowUpRightIcon } from "../commonComponent/icons";

interface IHeroSectionProps {
  title: string;
  subTitle: string;
  hideInfoCard?: boolean;
  eyebrow?: string;
}

const NAV_ITEMS = [
  { label: "Our Services", href: "/services", key: "services" },
  { label: "Portfolio", href: "/portfolio", key: "portfolio" },
  { label: "Offshore & Hire", href: "/offshore-hire", key: "offshore-hire" },
  { label: "Careers", href: "/careers", key: "careers" },
  { label: "About Us", href: "/about-us", key: "about-us" },
  { label: "Contact Us", href: "/contact-us", key: "contact-us" },
];

const SOCIAL_LINKS = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61563350815684",
    icon: "/assets/logos/facebook.svg",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/zenovise-innovative-solutions-pvt-ltd/",
    icon: "/assets/logos/linkedin.svg",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/zenoviseinnovativesolutions/",
    icon: "/assets/logos/instagram.svg",
  },
  {
    name: "X (Twitter)",
    href: "https://x.com/ZenoviseTech",
    icon: "/assets/logos/twitter.svg",
  },
];

const METRICS = [
  {
    index: "01",
    value: 70,
    suffix: "+",
    label: "Completed Projects",
    note: "Delivered across 12+ industries",
  },
  {
    index: "02",
    value: 6,
    suffix: "+",
    label: "Years of Experience",
    note: "Long-term global client partnerships",
  },
  {
    index: "03",
    value: 20,
    suffix: "+",
    label: "IT Experts Team",
    note: "Engineers, designers & strategists",
  },
];

const HeroSection = ({
  title,
  subTitle,
  hideInfoCard,
  eyebrow,
}: IHeroSectionProps) => {
  const pathname = usePathname() || "/";
  const activeSegment = pathname.split("/")[1] || "";
  const [isOpened, setIsOpened] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.92], [1, 0.35]);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsOpened(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpened(false);
    };
    if (isOpened) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpened]);

  const activeNavItem = NAV_ITEMS.find((n) => n.key === activeSegment);

  const subtitleParagraphs = subTitle
    .split(/<br\s*\/?>/gi)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <>
      <ScrollProgressBar />
      <header
        className={`${styles.header} ${isScrolled ? styles.headerScrolled : ""}`}
      >
        <div className={styles.headerInner}>
          <Link href="/" className={styles.headerLogo} aria-label="Zenovise Home">
            <Image
              src="/assets/logos/header-logo.svg"
              width={240}
              height={33}
              alt="Zenovise Technologies"
              priority
            />
          </Link>

          <nav className={styles.desktopNav} aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSegment === item.key;
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  className={`${styles.navLink} ${isActive ? styles.navLinkActive : ""}`}
                  aria-current={isActive ? "page" : undefined}
                >
                  <span className={styles.navLabel}>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="zenovise-nav-indicator"
                      className={styles.navActivePill}
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className={styles.headerActions}>
            <motion.a
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 24 }}
              href="https://meet.brevo.com/zenovise-technologies/30-minute-meeting"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.ctaButton}
            >
              <span>Get in touch</span>
              <ArrowUpRightIcon size={15} className={styles.ctaIcon} />
            </motion.a>

            <button
              type="button"
              className={`${styles.mobileToggle} ${isOpened ? styles.mobileToggleOpen : ""}`}
              onClick={() => setIsOpened((prev) => !prev)}
              aria-expanded={isOpened}
              aria-label={isOpened ? "Close navigation menu" : "Open navigation menu"}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isOpened && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className={styles.mobileBackdrop}
                onClick={() => setIsOpened(false)}
              />
              <motion.nav
                initial={{ opacity: 0, y: -16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: EASE_SIGNATURE }}
                className={styles.mobileDrawer}
                aria-label="Mobile navigation"
              >
                <div className={styles.mobileLinks}>
                  {NAV_ITEMS.map((item, idx) => {
                    const isActive = activeSegment === item.key;
                    return (
                      <motion.div
                        key={item.key}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.04 * idx, duration: 0.3 }}
                      >
                        <Link
                          href={item.href}
                          className={`${styles.mobileLink} ${
                            isActive ? styles.mobileLinkActive : ""
                          }`}
                          onClick={() => setIsOpened(false)}
                        >
                          <span>{item.label}</span>
                          <ArrowRightIcon size={16} />
                        </Link>
                      </motion.div>
                    );
                  })}
                </div>
                <div className={styles.mobileFooter}>
                  <a
                    href="https://meet.brevo.com/zenovise-technologies/30-minute-meeting"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.mobileCta}
                  >
                    <span>Book a 30-min call</span>
                    <ArrowUpRightIcon size={16} />
                  </a>
                  <div className={styles.mobileSocials}>
                    {SOCIAL_LINKS.map((s) => (
                      <a
                        key={s.name}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={s.name}
                        className={styles.mobileSocialBtn}
                      >
                        <Image src={s.icon} width={15} height={15} alt="" />
                      </a>
                    ))}
                  </div>
                </div>
              </motion.nav>
            </>
          )}
        </AnimatePresence>
      </header>

      <section
        ref={heroRef}
        className={`${styles.hero} ${hideInfoCard ? styles.heroCompact : ""}`}
      >
        {/* Parallax architectural backdrop + calm drifting ambient orbs */}
        <motion.div
          className={styles.heroBackdrop}
          style={{ y: bgY }}
          aria-hidden="true"
        >
          <div className={styles.heroImageLayer} />
          <div className={styles.heroGridOverlay} />
          <motion.div
            className={styles.heroGlowPrimary}
            animate={{
              x: [0, 32, -14, 0],
              y: [0, 22, -18, 0],
              scale: [1, 1.08, 0.96, 1],
            }}
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className={styles.heroGlowSecondary}
            animate={{
              x: [0, -28, 18, 0],
              y: [0, -24, 16, 0],
              scale: [1, 0.94, 1.07, 1],
            }}
            transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>

        {/* Discreet vertical social rail */}
        <aside className={styles.socialRail} aria-label="Social media links">
          <div className={styles.socialLine} aria-hidden="true" />
          {SOCIAL_LINKS.map((s) => (
            <motion.a
              key={s.name}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.name}
              className={styles.socialBtn}
              whileHover={{ y: -2, scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: "spring", stiffness: 400, damping: 24 }}
            >
              <Image src={s.icon} width={14} height={14} alt="" />
            </motion.a>
          ))}
          <div className={styles.socialLine} aria-hidden="true" />
        </aside>

        <motion.div
          className={styles.heroContainer}
          style={{ y: contentY, opacity: contentOpacity }}
        >
          {hideInfoCard && activeNavItem ? (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_SIGNATURE }}
              className={styles.breadcrumb}
            >
              <Link href="/">Home</Link>
              <span className={styles.breadcrumbSep}>/</span>
              <span>{activeNavItem.label}</span>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, ease: EASE_SIGNATURE }}
              className={styles.eyebrowPill}
            >
              <span className={styles.statusDot} aria-hidden="true" />
              <span>{eyebrow || "Digital Product Engineering & Growth Studio"}</span>
            </motion.div>
          )}

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease: EASE_SIGNATURE }}
            className={`${styles.heroTitle} ${
              hideInfoCard ? styles.heroTitleCompact : ""
            }`}
          >
            {title}
          </motion.h1>

          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.72, delay: 0.22, ease: EASE_SIGNATURE }}
            className={styles.heroRule}
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.28, ease: EASE_SIGNATURE }}
            className={styles.heroSubtitle}
          >
            {subtitleParagraphs.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </motion.div>

          {!hideInfoCard && (
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.36, ease: EASE_SIGNATURE }}
              className={styles.heroActions}
            >
              <motion.a
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 400, damping: 24 }}
                href="https://meet.brevo.com/zenovise-technologies/30-minute-meeting"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.primaryHeroBtn}
              >
                <span>Start Your Project</span>
                <ArrowRightIcon size={17} />
              </motion.a>
              <motion.div
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 400, damping: 24 }}
              >
                <Link href="/portfolio" className={styles.secondaryHeroBtn}>
                  <span>Explore Our Work</span>
                </Link>
              </motion.div>
            </motion.div>
          )}

          {/* Architectural KPI Strip */}
          {!hideInfoCard && (
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.78, delay: 0.42, ease: EASE_SIGNATURE }}
              className={styles.metricsBar}
            >
              {METRICS.map((metric, idx) => (
                <React.Fragment key={metric.label}>
                  <SpotlightCard
                    className={styles.metricCell}
                    spotlightColor="rgba(139, 188, 58, 0.1)"
                  >
                    <motion.div
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.65,
                        delay: 0.48 + idx * 0.1,
                        ease: EASE_SIGNATURE,
                      }}
                      className={styles.metricCellInner}
                    >
                      <span className={styles.metricIndex}>{metric.index}</span>
                      <div className={styles.metricValue}>
                        <AnimatedCounter
                          target={metric.value}
                          suffix={metric.suffix}
                          duration={1.4 + idx * 0.16}
                        />
                      </div>
                      <div className={styles.metricLabel}>{metric.label}</div>
                      <div className={styles.metricNote}>{metric.note}</div>
                      <span className={styles.metricHoverLine} aria-hidden="true" />
                    </motion.div>
                  </SpotlightCard>
                  {idx < METRICS.length - 1 && (
                    <div className={styles.metricDivider} aria-hidden="true" />
                  )}
                </React.Fragment>
              ))}
            </motion.div>
          )}
        </motion.div>
      </section>
    </>
  );
};

export default HeroSection;
