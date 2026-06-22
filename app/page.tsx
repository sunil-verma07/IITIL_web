import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import Benefits from "@/components/sections/Benefits";
import ServicesStack from "@/components/sections/ServicesStack";
import IITILComparison from "@/components/sections/IITILComparison";
import WorkProcess from "@/components/sections/WorkProcess";
import CaseStudies from "@/components/sections/CaseStudies";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import CTABanner from "@/components/sections/CTABanner";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#020817]">
      <Navbar />
      <Hero />
      <Benefits />
      <ServicesStack />
      <IITILComparison />
      <WorkProcess />
      <CaseStudies />
      <Testimonials />
      <FAQ />
      <CTABanner />
      <Footer />
    </main>
  );
}