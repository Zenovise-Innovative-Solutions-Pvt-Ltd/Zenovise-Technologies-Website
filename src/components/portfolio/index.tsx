import React from "react";
import HeroSection from "../HeroSection";
import Footer from "../footer/footer";
import SectionLayout from "../commonComponent/sectionLayout";
import ExploreCaseSudies from "./exploreCaseSudies";
import HireDeveloperSection from "../commonComponent/hireDeveloperSection";
import ContactUsSection from "../commonComponent/contactUsSection";

const Portfolio = () => {
  return (
    <main>
      <HeroSection
        title="Our Best Work"
        subTitle="Explore our case studies and recent partnerships spanning product design, web & mobile engineering, and conversion-focused growth."
        hideInfoCard
      />
      <SectionLayout
        eyebrow="Selected Projects"
        title="Explore Our Case Studies & Success Stories"
        subTitle="Filter by discipline to see how we help ambitious brands ship polished, high-performing digital products."
        backgroundColor="#F7F9FC"
        mainContent={<ExploreCaseSudies />}
      />
      <HireDeveloperSection />
      <ContactUsSection />
      <Footer />
    </main>
  );
};

export default Portfolio;
