import React from "react";
import HeroSection from "../HeroSection";
import Footer from "../footer/footer";
import styles from "./services.module.scss";
import ServiceInfoCard from "../commonComponent/serviceInfoCard";
import { servicesCardItem } from "../helper/utils";
import SectionLayout from "../commonComponent/sectionLayout";
import CommentCarouselComponent from "../commonComponent/commentsCarouselComponent";
import HireDeveloperSection from "../commonComponent/hireDeveloperSection";
import ContactUsSection from "../commonComponent/contactUsSection";
import TechStackShowcase from "../commonComponent/TechStackShowcase";

const Services = () => {
  return (
    <main>
      <HeroSection
        title="Design & Engineering Services Built to Accelerate Growth"
        subTitle="We offer end-to-end application development services including strategy, prototyping, design systems, full-stack engineering, and migration to modern cloud architectures. Secure, scalable, and responsive by default."
        hideInfoCard
      />
      <SectionLayout
        eyebrow="Capabilities"
        title="Get High-End Custom IT Solutions"
        subTitle="We specialize in tailor-made technology solutions for startups, small and medium businesses, and enterprises to achieve operational excellence."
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
                href="/contact-us"
              />
            ))}
          </div>
        }
      />
      <SectionLayout
        eyebrow="Modern Tooling"
        title="Our Technology Stack"
        subTitle="Selecting the right tech stack matters. Explore the frameworks, platforms, and cloud tools our engineers use to ship fast, maintainable products."
        backgroundColor="#F7F9FC"
        mainContent={<TechStackShowcase />}
      />
      <SectionLayout
        eyebrow="Testimonials"
        title="What Our Clients Say"
        subTitle="Hear directly from the teams and founders we partner with across the globe."
        backgroundColor="#FFFFFF"
        mainContent={<CommentCarouselComponent />}
      />
      <HireDeveloperSection />
      <ContactUsSection />
      <Footer />
    </main>
  );
};

export default Services;
