import React from "react";
import HeroSection from "../HeroSection";
import SectionLayout from "../commonComponent/sectionLayout";
import {
  industriesCardItem,
  processCardItem,
  servicesCardItem,
} from "../helper/utils";
import ServiceInfoCard from "../commonComponent/serviceInfoCard";
import styles from "./home.module.scss";
import ProcessCard from "../commonComponent/processCard";
import IndustriesCard from "../commonComponent/industriesCard";
import CommentCarouselComponent from "../commonComponent/commentsCarouselComponent";
import HireDeveloperSection from "../commonComponent/hireDeveloperSection";
import DpiitRecognitionSection from "../commonComponent/DpiitRecognitionSection";
import ProjectsCarouselComponent from "../commonComponent/projectsCarouselComponent";
import TechStackShowcase from "../commonComponent/TechStackShowcase";
import ContactUsSection from "../commonComponent/contactUsSection";
import Footer from "../footer/footer";

const Home = () => {
  return (
    <main>
      <HeroSection
        eyebrow="Digital Product Engineering & Growth Studio"
        title="Crafting Digital Products & Campaigns That Drive Real Growth"
        subTitle="Zenovise partners with ambitious startups and enterprises to engineer scalable web & mobile apps, refined UI/UX systems, and high-converting digital marketing."
      />

      <SectionLayout
        eyebrow="What We Do"
        title="Get High-End Custom IT Solutions"
        subTitle="We specialize in tailor-made technology solutions for startups, small and medium businesses, and enterprises focused on operational excellence."
        buttonText="View All Services"
        buttonHref="/services"
        backgroundColor="#FFFFFF"
        mainContent={
          <div className={styles.servicesGrid}>
            {servicesCardItem.map((item, index) => (
              <ServiceInfoCard
                key={item.title}
                index={index}
                title={item.title}
                description={item.description}
                color={item.color}
                tag={item.tag}
                href={item.href}
              />
            ))}
          </div>
        }
      />

      <SectionLayout
        eyebrow="How We Deliver"
        title="Process We Follow"
        subTitle="A diligent, transparent methodology for every engagement — keeping strategy, design, engineering, and launch perfectly aligned."
        buttonText="Explore Our Process"
        buttonHref="/offshore-hire"
        backgroundColor="#F0F3F7"
        mainContent={
          <div className={styles.processGrid}>
            {processCardItem.map((item, index) => (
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
        eyebrow="Selected Work"
        title="Our Recent Projects"
        subTitle="Explore a curated look at our recent design, engineering, and growth partnerships."
        backgroundColor="#0C1926"
        titleColor="#FFFFFF"
        subTitleColor="#BCCAD9"
        showVectorImage
        mainContent={<ProjectsCarouselComponent />}
      />

      <SectionLayout
        eyebrow="Modern Engineering"
        title="Technologies We Master"
        subTitle="We pair battle-tested frameworks with modern motion, cloud, and analytics tooling to ship fast, maintainable digital products."
        buttonText="Explore Full Stack"
        buttonHref="/services"
        backgroundColor="#F7F9FC"
        mainContent={<TechStackShowcase compact />}
      />

      <SectionLayout
        eyebrow="Domain Expertise"
        title="Industries We Serve"
        subTitle="We bring proven product thinking and technical execution across diverse industry verticals."
        buttonText="Explore Case Studies"
        buttonHref="/portfolio"
        backgroundColor="#FFFFFF"
        mainContent={
          <div className={styles.industriesGrid}>
            {industriesCardItem.map((item, index) => (
              <IndustriesCard
                key={item.title}
                index={index}
                title={item.title}
                subtitle={item.subtitle}
                imageSrc={item.imageSrc}
              />
            ))}
          </div>
        }
      />

      <SectionLayout
        eyebrow="Client Voices"
        title="What Our Clients Say"
        subTitle="Trusted by founders, product leaders, and operations teams who value craft, transparency, and reliable delivery."
        backgroundColor="#F7F9FC"
        mainContent={<CommentCarouselComponent />}
      />

      <HireDeveloperSection />
      <DpiitRecognitionSection />
      <ContactUsSection />
      <Footer />
    </main>
  );
};

export default Home;
