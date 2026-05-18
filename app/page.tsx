import HeroNew from "@/components/home/HeroNew";
import LogoMarquee from "@/components/home/LogoMarquee";
import ProductDemo from "@/components/home/ProductDemo";
import ModuleSlider from "@/components/home/ModuleSlider";
import WhyHive from "@/components/home/WhyHive";
import AnimatedStats from "@/components/home/AnimatedStats";
import IndustriesRow from "@/components/home/IndustriesRow";
import TestimonialSlider from "@/components/home/TestimonialSlider";
import FAQ from "@/components/home/FAQ";
import CTA from "@/components/CTA";

export default function HomePage() {
  return (
    <>
      <HeroNew />
      <LogoMarquee />
      <ProductDemo />
      <WhyHive />
      <ModuleSlider />
      <AnimatedStats />
      <IndustriesRow />
      <TestimonialSlider />
      <FAQ />
      <CTA />
    </>
  );
}
