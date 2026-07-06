import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Problem } from "@/components/Problem";
import { Pillars } from "@/components/Pillars";
import { HeroStory } from "@/components/HeroStory";
import { Channels } from "@/components/Channels";
import { Results } from "@/components/Results";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative overflow-x-clip">
      <Nav />
      <Hero />
      <Problem />
      <Pillars />
      <HeroStory />
      <Channels />
      <Results />
      <FinalCTA />
      <Footer />
    </main>
  );
}
