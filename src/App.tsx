import { ScrollScrub } from "@/components/scroll-scrub/scroll-scrub";
import { MotionObserver } from "@/components/site/reveal";
import { Compound, Cop32, DayCycle, Experiences, Footer, Nav, Partner } from "@/components/site/sections";
import { scrollScrubScenes, scrollScrubTheme } from "@/scroll-scrub-scenes";

// The whole page is one evening at Ad Astra Addis: the scroll plays the film
// while the chapters read over it, then the content sections follow.
export function App() {
  return (
    <>
      <Nav />
      <main id="top">
        <ScrollScrub scenes={scrollScrubScenes} theme={scrollScrubTheme} />
        <Experiences />
        <Cop32 />
        <Compound />
        <DayCycle />
        <Partner />
      </main>
      <Footer />
      <MotionObserver />
    </>
  );
}
