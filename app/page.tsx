'use client';

import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import HowToParticipate from '@/components/sections/HowToParticipate';
import Rounds from '@/components/sections/Rounds';
import Prizes from '@/components/sections/Prizes';
import Sponsors from '@/components/sections/Sponsors';
import Crew from '@/components/sections/Crew';
import FAQ from '@/components/sections/FAQ';
import Contact from '@/components/sections/Contact';
import SmoothScroll from '@/components/ui/SmoothScroll';
import Hotbar from '@/components/ui/Hotbar';
import XPBar from '@/components/ui/XPBar';
import HUD from '@/components/ui/HUD';
import BackgroundScene from '@/components/3d/BackgroundScene';

export default function Home() {
  return (
    <SmoothScroll>
      <BackgroundScene />
      <HUD />
      <XPBar />
      <Hotbar />
      <main className="flex flex-col min-h-screen">
        <Hero />
        <About />
        <HowToParticipate />
        <Rounds />
        <Prizes />
        <Sponsors />
        <Crew />
        <FAQ />
        <Contact />

        <footer className="py-8 text-center text-stone-dark text-sm bg-black">
          © 2025 Deep Dark Event. Not affiliated with Mojang Studios.
        </footer>
      </main>
    </SmoothScroll>
  );
}
