import React from "react";
import HeroSection from "../HeroSection";
import Footer from "../footer/footer";
import SectionLayout from "../commonComponent/sectionLayout";
import HireDeveloper from "./hireDeveloper";
import ProcessFollow from "./processFollow";
import HireFromUsCards from "./hireFromUsCards";
import ServiceDetails from "./serviceDetails";
import HireUs from "./hireUs";

const OffshoreHire = () => {
  return (
    <main>
      <HeroSection
        title="Offshore Team"
        subTitle="Cost-effective, senior engineering talent dedicated to your roadmap — ready to plug into your workflow and ship high-performing digital products."
        hideInfoCard
      />
      <SectionLayout
        eyebrow="Onboarding Flow"
        title="Process We Follow"
        backgroundColor="#FFFFFF"
        mainContent={<ProcessFollow />}
      />
      <SectionLayout
        eyebrow="Available Specialists"
        title="Hire Dedicated Developers"
        subTitle="Start your project with passionate, vetted engineers on an hourly, monthly, or full-time basis tailored to your business needs."
        backgroundColor="#F7F9FC"
        mainContent={<HireDeveloper />}
      />
      <SectionLayout
        eyebrow="Why Zenovise"
        title="Why Hire From Us?"
        titleColor="#FFFFFF"
        subTitleColor="#BCCAD9"
        backgroundColor="#0C1926"
        showVectorImage
        mainContent={<HireFromUsCards />}
      />
      <SectionLayout
        eyebrow="Scope & Expertise"
        title="Service Details"
        backgroundColor="#F7F9FC"
        mainContent={<ServiceDetails />}
      />
      <SectionLayout
        eyebrow="Request Talent"
        title="Build Your Dedicated Team"
        subTitle="Tell us the role, stack, and timeline you need — we will send matched profiles within 48 hours."
        backgroundColor="#FFFFFF"
        mainContent={<HireUs />}
      />
      <Footer />
    </main>
  );
};

export default OffshoreHire;
