import React from "react";
import Image from "next/image";
import HeroSection from "../HeroSection";
import Footer from "../footer/footer";
import SectionLayout from "../commonComponent/sectionLayout";
import styles from "./aboutUs.module.scss";
import GlobalPresenceCard from "../commonComponent/globalPresenceCard";
import { valuesCardList } from "../helper/utils";
import ProcessCard from "../commonComponent/processCard";
import AboutUsValues from "./aboutUsValues";

const AboutUs = () => {
  return (
    <main>
      <HeroSection
        title="The Zenovise Story"
        subTitle={`Zenovise Innovative Solutions Pvt. Ltd. began with a clear aspiration: to build one of the most dependable, craft-driven software development teams around the globe. We engineer distinctive web and mobile products for startups, growing brands, and enterprises.<br/>Our culture centers on systematic execution, creative problem solving, and zero compromise on quality. Every project is an opportunity to build lasting digital value for our clients and their customers.`}
        hideInfoCard
      />
      <SectionLayout
        eyebrow="What Drives Us"
        title="Our Vision, Mission & Core Values"
        subTitle="Our entire team is passionately devoted to the principles that shape every product we ship."
        backgroundColor="#FFFFFF"
        mainContent={<AboutUsValues />}
      />
      <SectionLayout
        eyebrow="Our Principles"
        title="We Believe in Our Values"
        subTitle="We stand behind our values in every sprint and client partnership — striving for excellence without shortcuts."
        buttonText="Explore Our Work"
        buttonHref="/portfolio"
        backgroundColor="#F0F3F7"
        mainContent={
          <div className={styles.valuesGrid}>
            {valuesCardList.map((item, index) => (
              <ProcessCard
                key={item.title}
                index={index}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>
        }
      />
      <SectionLayout
        eyebrow="Delivery Hub"
        title="Global Presence"
        subTitle="With our software development center in India, we proudly build long-term relationships with clients worldwide."
        backgroundColor="#FFFFFF"
        mainContent={<GlobalPresenceCard />}
      />
      <SectionLayout
        eyebrow="Recognition"
        title="Awards & Memberships"
        subTitle="Our dedication to thoughtful engineering and design consistency has earned recognition from partners and industry communities alike."
        backgroundColor="#F7F9FC"
        mainContent={
          <div className={styles.awardFrame}>
            <Image
              className={styles.awardImage}
              src="/assets/images/award-membership.svg"
              alt="Zenovise awards and memberships"
              width={860}
              height={240}
            />
          </div>
        }
      />
      <Footer />
    </main>
  );
};

export default AboutUs;
