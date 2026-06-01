import HeroNew from "@/components/home/HeroNew";
import Intro from "@/components/home/Intro";
import WhatWeHandle from "@/components/home/WhatWeHandle";
import WhyHive from "@/components/home/WhyHive";
import HowWeWork from "@/components/home/HowWeWork";
import IdealFit from "@/components/home/IdealFit";
import CTA from "@/components/CTA";

export default function HomePage() {
  return (
    <>
      <HeroNew />
      <Intro />
      <WhatWeHandle />
      <WhyHive />
      <HowWeWork />
      <IdealFit />
      <CTA />
    </>
  );
}
