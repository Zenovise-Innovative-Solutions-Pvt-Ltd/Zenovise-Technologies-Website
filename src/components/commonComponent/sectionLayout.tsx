import React from "react";
import Link from "next/link";
import styles from "./commonComponent.module.scss";
import { Reveal } from "../motion/MotionPrimitives";
import { ArrowRightIcon } from "./icons";

interface ISectionLayoutProps {
  title: string;
  subTitle?: string;
  mainContent?: React.ReactNode;
  buttonText?: string;
  buttonHref?: string;
  eyebrow?: string;
  titleBgWidth?: number;
  backgroundColor?: string;
  titleBgPosition?: {
    top?: string;
    left?: string;
    right?: string;
    transform?: string;
  };
  titleColor?: string;
  subTitleColor?: string;
  className?: string;
  showVectorImage?: boolean;
  vectorImageStyle?: React.CSSProperties;
}

const SectionLayout = (props: ISectionLayoutProps) => {
  const {
    title,
    subTitle,
    mainContent,
    backgroundColor,
    buttonText,
    buttonHref = "/services",
    eyebrow,
    titleColor,
    subTitleColor,
    className,
    showVectorImage,
  } = props;

  const isDark =
    backgroundColor?.toLowerCase() === "#0b0f13" ||
    backgroundColor?.toLowerCase() === "#020912" ||
    backgroundColor?.toLowerCase() === "#061b37" ||
    backgroundColor?.toLowerCase() === "#0c1926" ||
    titleColor?.toLowerCase() === "#ffffff";

  return (
    <section
      className={`${styles.sectionRoot} ${isDark ? styles.sectionDark : ""} ${
        className || ""
      }`}
      style={backgroundColor ? { backgroundColor } : undefined}
    >
      {showVectorImage && (
        <>
          <div className={styles.darkGlowTop} aria-hidden="true" />
          <div className={styles.darkGlowBottom} aria-hidden="true" />
          <div className={styles.darkGrid} aria-hidden="true" />
        </>
      )}

      <div className={styles.sectionInner}>
        <Reveal className={styles.sectionHeader}>
          {eyebrow && (
            <span
              className={`${styles.sectionEyebrow} ${
                isDark ? styles.sectionEyebrowDark : ""
              }`}
            >
              {eyebrow}
            </span>
          )}
          <h2
            className={styles.sectionTitle}
            style={titleColor ? { color: titleColor } : undefined}
          >
            {title}
          </h2>
          <div className={styles.sectionRule} aria-hidden="true" />
          {subTitle && (
            <p
              className={styles.sectionSubtitle}
              style={subTitleColor ? { color: subTitleColor } : undefined}
            >
              {subTitle}
            </p>
          )}
          {buttonText && (
            <Link
              href={buttonHref}
              className={`${styles.sectionButton} ${
                isDark ? styles.sectionButtonDark : ""
              }`}
            >
              <span>{buttonText}</span>
              <ArrowRightIcon size={16} />
            </Link>
          )}
        </Reveal>

        {mainContent && <div className={styles.sectionBody}>{mainContent}</div>}
      </div>
    </section>
  );
};

export default SectionLayout;
