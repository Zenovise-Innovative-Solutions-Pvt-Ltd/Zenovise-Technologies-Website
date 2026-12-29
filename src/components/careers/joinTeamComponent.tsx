import React from "react";
import styles from "./careers.module.scss";

const JoinTeamComponent = () => {
  return (
    <div className={styles.joinGrid}>
      <a href="mailto:hr@zenovise.in" className={styles.joinCard}>
        <p className={styles.joinLabel}>Share your Resume / CV at</p>
        <p className={styles.joinValue}>hr@zenovise.in</p>
      </a>
      <a href="tel:+919023031034" className={styles.joinCard}>
        <p className={styles.joinLabel}>Chat with our HR team</p>
        <p className={styles.joinValue}>+91 90230 31034</p>
      </a>
    </div>
  );
};

export default JoinTeamComponent;
