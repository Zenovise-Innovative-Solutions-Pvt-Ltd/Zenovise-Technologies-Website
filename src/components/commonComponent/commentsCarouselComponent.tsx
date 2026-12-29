"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, type PanInfo } from "motion/react";
import { clientCommentCardItem } from "../helper/utils";
import ClientCommentCard from "./clientCommentCard";
import styles from "./commonComponent.module.scss";
import { ArrowLeftIcon, ArrowRightIcon } from "./icons";
import { EASE_SIGNATURE } from "../motion/MotionPrimitives";

const AUTOPLAY_MS = 4200;
const WHEEL_COOLDOWN_MS = 520;

const CommentCarouselComponent = () => {
  const [visibleCount, setVisibleCount] = useState(3);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const lastWheelRef = useRef(0);

  const total = clientCommentCardItem.length;

  useEffect(() => {
    const updateCount = () => {
      if (window.innerWidth < 768) setVisibleCount(1);
      else if (window.innerWidth < 1100) setVisibleCount(2);
      else setVisibleCount(3);
    };
    updateCount();
    window.addEventListener("resize", updateCount);
    return () => window.removeEventListener("resize", updateCount);
  }, []);

  const paginate = useCallback(
    (dir: number) => {
      setActiveIndex((prev) => (prev + dir + total) % total);
    },
    [total]
  );

  // Smooth autoscroll one card at a time
  useEffect(() => {
    if (isPaused || total <= 1) return;
    const id = window.setInterval(() => paginate(1), AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [isPaused, paginate, total, activeIndex]);

  // Mouse drag / touch swipe
  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -45 || info.velocity.x < -320) paginate(1);
    else if (info.offset.x > 45 || info.velocity.x > 320) paginate(-1);
  };

  // Mouse wheel / trackpad horizontal scroll
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const dominant = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.shiftKey ? e.deltaY : 0;
    if (Math.abs(dominant) < 16) return;

    e.preventDefault();
    const now = Date.now();
    if (now - lastWheelRef.current < WHEEL_COOLDOWN_MS) return;
    lastWheelRef.current = now;
    paginate(dominant > 0 ? 1 : -1);
  };

  // Build ordered wrap-around visible window (true 1-by-1 sliding feel)
  const itemsToRender = Array.from({ length: total + visibleCount }, (_, i) => {
    return clientCommentCardItem[i % total];
  });

  const gapPx = 24;
  const slideBasisPercent = 100 / visibleCount;

  return (
    <div
      className={styles.testimonialCarouselRoot}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onWheel={handleWheel}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") paginate(1);
        if (e.key === "ArrowLeft") paginate(-1);
      }}
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label="Client testimonials"
    >
      <div className={styles.testimonialViewport}>
        <motion.div
          animate={{
            x: `calc(-${activeIndex * slideBasisPercent}% - ${
              (activeIndex * gapPx) / visibleCount
            }px)`,
          }}
          transition={{ duration: 0.6, ease: EASE_SIGNATURE }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.08}
          onDragEnd={handleDragEnd}
          style={{
            display: "flex",
            gap: `${gapPx}px`,
            cursor: "grab",
          }}
        >
          {itemsToRender.map((item, idx) => (
            <div
              key={`${idx}-${item.name}`}
              style={{
                flex: `0 0 calc(${slideBasisPercent}% - ${
                  ((visibleCount - 1) * gapPx) / visibleCount
                }px)`,
                minWidth: 0,
              }}
            >
              <ClientCommentCard item={item} />
            </div>
          ))}
        </motion.div>
      </div>

      <div className={styles.testimonialFooterControls}>
        <div className={styles.testimonialDots}>
          {clientCommentCardItem.map((_, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`${styles.testimonialDot} ${
                  isActive ? styles.testimonialDotActive : ""
                }`}
                aria-label={`View testimonial ${idx + 1}`}
                aria-current={isActive ? "true" : undefined}
              />
            );
          })}
        </div>

        <div className={styles.testimonialArrowGroup}>
          <button
            type="button"
            onClick={() => paginate(-1)}
            className={styles.testimonialArrowBtn}
            aria-label="Previous testimonial"
          >
            <ArrowLeftIcon size={17} />
          </button>
          <button
            type="button"
            onClick={() => paginate(1)}
            className={styles.testimonialArrowBtn}
            aria-label="Next testimonial"
          >
            <ArrowRightIcon size={17} />
          </button>
        </div>

        <Link href="/portfolio" className={styles.testimonialMoreLink}>
          <span>Explore More</span>
          <ArrowRightIcon size={15} />
        </Link>
      </div>
    </div>
  );
};

export default CommentCarouselComponent;
