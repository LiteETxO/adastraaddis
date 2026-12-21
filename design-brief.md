# Ad Astra Addis — design brief

- **Design read:** for COP32 delegates, the City, investors and Addis Ababa residents; the register is cinematic, confident and warm: a premium night out, not a corporate brochure.
- **Concept spine:** stage / spotlight — "the night is the stage". The site is one evening at Ad Astra Addis: arrival at dusk, the four worlds, the summit fortnight, the compound, and a final rise to the stars (the name).
- **Delivery tier:** cinema. The Tier-1 mechanic is the scroll-scrub film; surrounding motion is transform-only CSS with reduced-motion fallbacks.
- **Locked palette (the user's own proposal brand; overrides the default bans):** night navy ground #0E1333 / #14183A / #1B2150, ivory ink #F4EFE4, muted #A9ADC2, one accent: star gold #D4A64A. Defence: it is the palette of the printed investment proposal, so the site and the document read as one brand. No purple glow, no neon; the only blue and violet light lives inside the photographs.
- **Locked type:** Outfit (display and body) + IBM Plex Mono (facts, times, labels). Sans, not serif: the venue is futuristic, not heritage.
- **Animation mode: animated-website**
- **Journey shape:** single-shot. ONE continuous ~15 s film (slow push-in across the plaza, then a rise over the roof to the stars), encoded once and sliced into five consecutive segments so each chapter owns an exact-frame slice of the same take; seams are consecutive frames of one clip.
- **Journey (chapters over the film):**
  1. Arrival — "A new night for Addis Ababa" — the center, opening for COP32, November 2027. CTA: Enquire. (wide shot)
  2. Four worlds — "Four worlds under one roof" — immersive hall, events hall, KTV / lounge / club, family and gaming. (push-in)
  3. COP32 — kicker "8 to 19 November 2027" — "Built for the summit, open for decades". (facade close)
  4. The compound — "A compound, not a building" — 10,000 m², 3 to 3.5 ha, plaza for 1,500. (rise over the roof)
  5. To the stars — kicker "Ad astra" — "To the stars, from Addis Ababa". CTA: Partner with us. (tilt to the stars)
- **World grammar:** night, navy sky with faint stars, the curved LED media-wall building centered, slow waves of blue and gold light on the facade, polished plaza, no people, no text; one continuous move, locked exposure. Mobile framing: subject center-safe, lighter 720p encode, posters from the encoded clips.
- **Film source (2026-12-21):** the AI video models are locked on the owner's current Higgsfield plan, so the single-shot film is a real camera move rendered with ffmpeg from the owner's concept renders (push-in on the facade, dissolve to the plaza concert, tilt up from the lit building to the night sky), 15 s at 1280x720, sliced into five exact-frame chapters. It is to be replaced by the generated film (same file names, same chapters) once the plan allows video generation.
- **Delivery budget:** ≤32 MiB desktop, ≤16 MiB mobile.
- **Section plan (after the journey):** (A) Experiences: off-grid editorial, large image + hover rows; (B) COP32 fortnight: poster-stacked, oversized date as structure, four night cards; (C) The compound: image-as-canvas aerial with a mono facts strip; (D) From morning coffee to late night: horizontal scroll strip of five time cards with the generated icons; (E) Partner: color-blocked diptych with a framed-bracket CTA; (F) footer. Six families, no repeats. Eyebrow budget ceil(11/3) = 4; used: 2 chapter kickers + 1 section kicker = 3.
- **Asset plan:** the user's seven concept renders (own assets, used as-is), the aerial from the proposal, generated plates (night sky, LED macro), generated six-glyph icon set, generated eight-point star logo mark and head kit, site OG card, composed launch cover for app-meta.
- **CTA inventory (bespoke, no shared button style):** Nav "Enquire" = star glyph that turns + label; Hero "Enquire" = oversized text link whose arrow travels along a drawn star path; chapter 5 "Partner with us" = underline that is an LED waveform; Experience rows = whole-row hover reveals the photo and slides the index digit; Partner block "Enquire" = framed block whose gold corner brackets close around the label (the one rationed garment on the page). One label per intent: "Enquire" everywhere for contact.
- **Second-read moment:** the oversized date "8 to 19 November 2027" as structure in section B.
- **Anti-convergence ledger:** first build in this chat.
