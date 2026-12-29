"use client";

import React from "react";
import styles from "./commonComponent.module.scss";
import { StarIcon } from "./icons";

interface IClientCommentCardProps {
  item: {
    name: string;
    role?: string;
    company?: string;
    comment: string;
  };
  borderPosition?: string;
}

const ClientCommentCard = ({ item }: IClientCommentCardProps) => {
  const initials = item.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <article className={styles.testimonialCard}>
      <div className={styles.testimonialTop}>
        <div className={styles.starRow} aria-label="5 out of 5 stars">
          {Array.from({ length: 5 }).map((_, i) => (
            <StarIcon key={i} size={15} />
          ))}
        </div>
        <span className={styles.quoteGlyph} aria-hidden="true">
          &ldquo;
        </span>
      </div>

      <p className={styles.testimonialText}>{item.comment}</p>

      <div className={styles.testimonialAuthor}>
        <div className={styles.authorAvatar} aria-hidden="true">
          {initials}
        </div>
        <div>
          <p className={styles.authorName}>{item.name}</p>
          {(item.role || item.company) && (
            <p className={styles.authorRole}>
              {[item.role, item.company].filter(Boolean).join(" · ")}
            </p>
          )}
        </div>
      </div>
    </article>
  );
};

export default ClientCommentCard;
