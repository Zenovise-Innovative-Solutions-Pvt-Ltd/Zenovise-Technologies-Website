import React from "react";
import Image from "next/image";
import HeroSection from "../HeroSection";
import styles from "./careers.module.scss";
import Footer from "../footer/footer";
import SectionLayout from "../commonComponent/sectionLayout";
import { hiringProcessSteps } from "../helper/utils";
import JobPositions from "./jobPositions";
import JoinTeamComponent from "./joinTeamComponent";

const Careers = () => {
  return (
    <main>
      <HeroSection
        title="It’s Time to Grow Your Career"
        subTitle="At Zenovise we value passion, curiosity, and ownership. We focus not just on who you are today, but on what you can build and become alongside a supportive engineering team."
        hideInfoCard
      />
      <SectionLayout
        eyebrow="Simple & Transparent"
        title="Our Hiring Process"
        backgroundColor="#FFFFFF"
        mainContent={
          <div className={styles.hiringStepsGrid}>
            {hiringProcessSteps.map((step, index) => (
              <div key={step.name} className={styles.hiringStepCard}>
                <span className={styles.stepBadge}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <Image
                  src={`/assets/images/${step.imgName}.svg`}
                  alt={step.name}
                  width={92}
                  height={92}
                />
                <p className={styles.stepName}>{step.name}</p>
              </div>
            ))}
          </div>
        }
      />
      <SectionLayout
        eyebrow="Open Roles"
        title="Job Positions"
        subTitle="Explore current openings across engineering, mobile, and business development."
        backgroundColor="#F7F9FC"
        mainContent={<JobPositions />}
      />
      <SectionLayout
        eyebrow="Reach HR Directly"
        title="Join Our Team"
        backgroundColor="#FFFFFF"
        mainContent={<JoinTeamComponent />}
      />
      <Footer />
    </main>
  );
};

export default Careers;
