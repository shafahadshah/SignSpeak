"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProblemSection from "@/components/ProblemSection";
import FeaturesSection from "@/components/FeaturesSection";
import HowItWorks from "@/components/HowItWorks";
import WhyItMatters from "@/components/WhyItMatters";
import WhyChooseUs from "@/components/WhyChooseUs";
import TeamInfo from "@/components/TeamInfo";
import ImpactSection from "@/components/ImpactSection"; 
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col">
      <Navbar />
      <HeroSection />
      <ProblemSection />
      <FeaturesSection />
      <HowItWorks />
      <WhyItMatters />
              <WhyChooseUs />

        <ImpactSection />
       <TeamInfo/>
      <FAQSection />   

      <Footer />
    </div>
  );
}