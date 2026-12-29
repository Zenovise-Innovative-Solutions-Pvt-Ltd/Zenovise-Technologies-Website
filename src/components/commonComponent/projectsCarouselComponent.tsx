"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, type PanInfo } from "motion/react";
import { recentProjects } from "../helper/utils";
import RecentProjectDetails from "./recentProjectDetails";
import styles from "./commonComponent.module.scss";
import { ArrowLeftIcon, ArrowRightIcon } from "./icons";
import { EASE_SIGNATURE } from "../motion/MotionPrimitives";

const AUTOPLAY_MS = 6500;
const SWIPE_THRESHOLD = 60;

const slideVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? 72 : -72,
    scale: 0.985,
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? -72 : 72,
    scale: 0.985,
  }),
};

const ProjectsCarouselComponent = () => {
  const [[activeIndex, direction], setSlide] = useState<[number, number]>([0, 1]);
  const [isPaused, setIsPaused] = useState(false);
  const lastWheelRef = useRef(0);

  const total = recentProjects.length;

  const paginate = useCallback(
    (dir: number) => {
      setSlide(([prev]) => [(prev + dir + total) % total, dir]);
    },
    [total]
  );

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const dominant = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.shiftKey ? e.deltaY : 0;
    if (Math.abs(dominant) < 16) return;
    e.preventDefault();
    const now = Date.now();
    if (now - lastWheelRef.current < 560) return;
    lastWheelRef.current = now;
    paginate(dominant > 0 ? 1 : -1);
  };

  const goToSlide = (target: number) => {
    setSlide(([prev]) => {
      if (target === prev) return [prev, 0];
      return [target, target > prev ? 1 : -1];
    });
  };

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => paginate(1), AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, paginate, activeIndex]);

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -SWIPE_THRESHOLD || info.velocity.x < -400) {
      paginate(1);
    } else if (info.offset.x > SWIPE_THRESHOLD || info.velocity.x > 400) {
      paginate(-1);
    }
  };

  const activeProject = recentProjects[activeIndex];

  return (
    <div
      className={styles.projectCarouselRoot}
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
      aria-label="Featured projects showcase"
    >
      <div className={styles.projectViewport}>
        <AnimatePresence mode="wait" custom={direction} initial={false}>
          <motion.div
            key={activeIndex}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.55, ease: EASE_SIGNATURE }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.18}
            onDragEnd={handleDragEnd}
            style={{ cursor: "grab" }}
          >
            <RecentProjectDetails
              index={activeIndex}
              total={total}
              title={activeProject.title}
              description={activeProject.description}
              category={activeProject.category}
              imageSrc={activeProject.imageSrc}
              metrics={activeProject.metrics}
              tags={activeProject.tags}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Mature Carousel Controls Bar */}
      <div className={styles.carouselControlsBar}>
        <div className={styles.carouselProgressList}>
          {recentProjects.map((project, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={project.title}
                type="button"
                onClick={() => goToSlide(idx)}
                className={`${styles.carouselProgressTrack} ${
                  isActive ? styles.carouselProgressTrackActive : ""
                }`}
                aria-label={`Go to project ${idx + 1}: ${project.title}`}
                aria-current={isActive ? "true" : undefined}
              >
                {isActive && (
                  <motion.span
                    key={`${activeIndex}-${isPaused}`}
                    className={styles.carouselProgressFill}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: isPaused ? 1 : 1 }}
                    transition={{
                      duration: isPaused ? 0.2 : AUTOPLAY_MS / 1000,
                      ease: "linear",
                    }}
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className={styles.carouselCounter}>
          <span>{String(activeIndex + 1).padStart(2, "0")}</span>
          <span className={styles.carouselCounterSlash}>/</span>
          <span className={styles.carouselCounterTotal}>
            {String(total).padStart(2, "0")}
          </span>
        </div>

        <div className={styles.carouselArrowGroup}>
          <motion.button
            type="button"
            onClick={() => paginate(-1)}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            className={styles.carouselArrowBtn}
            aria-label="Previous project"
          >
            <ArrowLeftIcon size={18} />
          </motion.button>
          <motion.button
            type="button"
            onClick={() => paginate(1)}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            className={styles.carouselArrowBtn}
            aria-label="Next project"
          >
            <ArrowRightIcon size={18} />
          </motion.button>
        </div>
      </div>
    </div>
  );
};

export default ProjectsCarouselComponent;
