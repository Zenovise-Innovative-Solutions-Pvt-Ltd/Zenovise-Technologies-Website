import React from "react";
import HeroSection from "../HeroSection";
import Footer from "../footer/footer";
import ContactUsSection from "../commonComponent/contactUsSection";
import SectionLayout from "../commonComponent/sectionLayout";
import GlobalPresenceCard from "../commonComponent/globalPresenceCard";

const ContactUs = () => {
  return (
    <main>
      <HeroSection
        title="Grow Your Business With Our Expertise"
        subTitle="We understand the importance of approaching every engagement with clarity and craft. Reach out to discuss your roadmap."
        hideInfoCard
      />
      <ContactUsSection showCard />
      <SectionLayout
        eyebrow="Where We Are"
        title="Global Presence"
        subTitle="From our software development center in Surat, India, we proudly build long-term partnerships with clients across the globe."
        backgroundColor="#F0F3F7"
        mainContent={<GlobalPresenceCard />}
      />
      <Footer />
    </main>
  );
};

export default ContactUs;
