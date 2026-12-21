/**
 * Scene data for the scroll-scrub journey (Ad Astra Addis).
 *
 * Single-shot journey: ONE continuous 15 s film, encoded once and sliced into
 * five consecutive segments (scene-01 … scene-05), so every chapter owns an
 * exact-frame slice of the same take. Every `poster` is the exact first frame
 * of the encoded clip beside it. Keep this array a module constant.
 */
import { createElement } from "react";

import type {
  ScrollScrubScene,
  ScrollScrubTheme,
} from "@/components/scroll-scrub/scroll-scrub";
import { HeroEnquire, PartnerThread } from "@/components/site/ctas";

/** Brand tokens for the journey layer (the proposal palette). */
export const scrollScrubTheme: ScrollScrubTheme = {
  accent: "#d4a64a",
  background: "#0e1333",
  ink: "#f4efe4",
  muted: "#a9adc2",
};

const world = (n: string) => ({
  clip: `/assets/world/scene-${n}.mp4`,
  mobileClip: `/assets/world/scene-${n}-mobile.mp4`,
  mobilePoster: `/assets/world/scene-${n}-mobile-poster.png`,
  poster: `/assets/world/scene-${n}-poster.png`,
});

export const scrollScrubScenes: ScrollScrubScene[] = [
  {
    ...world("01"),
    id: "arrival",
    label: "Arrival",
    title: "A new night for Addis Ababa",
    body: "Ad Astra Addis is an entertainment and experience center for the capital, opening for COP32 in November 2027.",
    tags: ["Opening November 2027"],
    actions: createElement(HeroEnquire),
    scroll: 1.6,
  },
  {
    ...world("02"),
    id: "worlds",
    label: "Four worlds",
    title: "Four worlds under one roof",
    body: "An immersive digital art hall, a live music and events hall, KTV rooms with a lounge and club, and a family and gaming zone.",
    align: "right",
    scroll: 1.6,
  },
  {
    ...world("03"),
    id: "summit",
    label: "COP32",
    kicker: "8 to 19 November 2027",
    title: "Built for the summit, open for decades",
    body: "Receptions, side events and a nightly cultural programme for delegates. Then a calendar for the city, every week of the year.",
    scroll: 1.6,
  },
  {
    ...world("04"),
    id: "compound-journey",
    label: "The compound",
    title: "A compound, not a building",
    body: "About 10,000 square metres in two buildings on 3 to 3.5 hectares, with an open-air plaza and amphitheatre for 1,500 people.",
    align: "right",
    scroll: 1.6,
  },
  {
    ...world("05"),
    id: "stars",
    label: "To the stars",
    kicker: "Ad astra",
    title: "To the stars, from Addis Ababa",
    body: "A stage for Ethiopia's story, told to the world at its brightest.",
    actions: createElement(PartnerThread),
    scroll: 1.8,
  },
];
