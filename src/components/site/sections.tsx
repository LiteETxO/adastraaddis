import { useState } from "react";

import { ENQUIRE_MAIL } from "./ctas";
import { Headline } from "./reveal";

const LOGO = "/assets/img/logo.png";

export function Nav() {
  return (
    <header className="aa-nav">
      <a className="aa-nav__brand" href="#top" aria-label="Ad Astra Addis, home">
        <img src={LOGO} alt="" width={30} height={30} />
        <span>Ad Astra Addis</span>
      </a>
      <ul className="aa-nav__links">
        <li><a href="#experiences">Experiences</a></li>
        <li><a href="#cop32">COP32</a></li>
        <li><a href="#compound">The compound</a></li>
        <li><a href="#partner">Partner</a></li>
      </ul>
      <a className="aa-nav__enquire" href={ENQUIRE_MAIL}>
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M12 2 L13.8 9.2 L21 11 L13.8 12.8 L12 20 L10.2 12.8 L3 11 L10.2 9.2 Z" />
        </svg>
        Enquire
      </a>
    </header>
  );
}

const EXPERIENCES = [
  { name: "Immersive hall", text: "A column-free hall wrapped in LED walls, an interactive floor and a signature show about Ethiopia's story.", img: "immersive", icon: "immersive", caption: "Immersive digital art hall" },
  { name: "Live music and events", text: "About 1,000 standing or 600 seated, with professional sound, light and LED staging for concerts and receptions.", img: "concert", icon: "stage", caption: "Live music and events hall" },
  { name: "KTV rooms", text: "Private karaoke rooms in a range of sizes for friends, families and companies.", img: "ktv", icon: "karaoke", caption: "A private KTV room" },
  { name: "Club and lounge", text: "A lounge bar and a nightclub with immersive light and sound, the center's steady year-round engine.", img: "club", icon: "stage", caption: "The club and lounge" },
  { name: "Family and gaming", text: "Interactive LED floors, VR and an e-sports arena, so the center serves families by day and at weekends.", img: "gaming", icon: "gaming", caption: "The family and gaming zone" },
] as const;

export function Experiences() {
  const [active, setActive] = useState(0);
  const current = EXPERIENCES[active] ?? EXPERIENCES[0];
  return (
    <section className="aa-section aa-exp" id="experiences" aria-labelledby="exp-title">
      <div className="aa-wrap">
        <Headline className="aa-h2" id="exp-title" text="Four worlds under one roof" />
        <p className="aa-lead" data-reveal="">Everything the capital does not yet offer at international standard, in one compound. Move over a row to see inside.</p>
        <div className="aa-exp__grid">
          <figure className="aa-exp__figure">
            <img
              key={current.img}
              src={`/assets/img/${current.img}.jpg`}
              srcSet={`/assets/img/${current.img}-sm.jpg 900w, /assets/img/${current.img}.jpg 1800w`}
              sizes="(min-width: 980px) 50vw, 100vw"
              alt={current.caption}
              width={1800}
              height={1016}
            />
            <figcaption>{current.caption}. Concept render.</figcaption>
          </figure>
          <ul className="aa-exp__rows">
            {EXPERIENCES.map((item, index) => (
              <li className="aa-exp__row" data-active={index === active ? "true" : "false"} key={item.name}>
                <button type="button" onMouseEnter={() => setActive(index)} onFocus={() => setActive(index)} onClick={() => setActive(index)} aria-pressed={index === active}>
                  <span className="aa-exp__index">{String(index + 1).padStart(2, "0")}</span>
                  <span>
                    <span className="aa-exp__name">{item.name}</span>
                    <span className="aa-exp__text">{item.text}</span>
                  </span>
                  <img className="aa-exp__icon" src={`/assets/icons/${item.icon}.png`} alt="" width={40} height={40} />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

const NIGHTS = [
  { icon: "stage", title: "Opening night", text: "A welcome for delegates, with Ethiopian music and the signature immersive show." },
  { icon: "karaoke", title: "Ethio-jazz nights", text: "The capital's own sound, live in the events hall, every evening of the summit." },
  { icon: "coffee", title: "Delegation dinners", text: "Receptions and side events with the coffee ceremony performed every day." },
  { icon: "plaza", title: "Closing celebration", text: "An open-air concert on the plaza for delegates and residents together." },
] as const;

export function Cop32() {
  return (
    <section className="aa-section aa-cop" id="cop32" aria-labelledby="cop-title">
      <div className="aa-wrap">
        <Headline as="p" className="aa-cop__date" id="cop-title" text="8 to 19 November 2027" accent="November" />
        <div className="aa-cop__cols">
          <div>
            <h3>Built for COP32</h3>
            <p>The United Nations climate conference comes to Addis Ababa. Tens of thousands of delegates, observers and journalists need somewhere to meet, unwind and experience the host city in the evenings.</p>
          </div>
          <div>
            <h3>Open for decades after it</h3>
            <p>After the summit the center keeps the city's calendar full: holidays, music seasons, school holidays and diaspora homecoming, on top of a weekly rhythm of concerts, family days, gaming and nightlife.</p>
          </div>
        </div>
        <ul className="aa-cop__nights">
          {NIGHTS.map((night) => (
            <li className="aa-cop__night" key={night.title}>
              <img src={`/assets/icons/${night.icon}.png`} alt="" width={36} height={36} />
              <strong>{night.title}</strong>
              <span>{night.text}</span>
            </li>
          ))}
        </ul>
        <figure className="aa-cop__plaza">
          <img src="/assets/img/plaza.jpg" srcSet="/assets/img/plaza-sm.jpg 900w, /assets/img/plaza.jpg 1800w" sizes="100vw" alt="An open-air concert on the plaza during COP32, concept render" width={1800} height={1016} loading="lazy" />
        </figure>
      </div>
    </section>
  );
}

const FACTS = [
  { label: "Buildings", value: "10,000 m² in two" },
  { label: "Site", value: "3 to 3.5 hectares" },
  { label: "Events hall", value: "1,000 standing" },
  { label: "Plaza", value: "1,500 people" },
  { label: "Parking", value: "400 cars" },
] as const;

export function Compound() {
  return (
    <section className="aa-section aa-cmp" id="compound" aria-labelledby="cmp-title">
      <div className="aa-cmp__canvas">
        <img src="/assets/img/aerial.jpg" alt="The compound from the air at night: the main building with its LED facade, the leisure wing, the amphitheatre plaza and parking. Concept render." width={1800} height={1013} loading="lazy" />
        <div className="aa-cmp__head">
          <div className="aa-wrap">
            <p className="aa-kicker">The compound</p>
            <Headline className="aa-h2" id="cmp-title" text="Two buildings, a plaza and the sky" />
            <p className="aa-lead" data-reveal="">A new compound on land allocated by the City: the main building with the immersive and events halls, a leisure wing for KTV, the club and the family zone, and an open-air amphitheatre between them.</p>
          </div>
        </div>
        <ul className="aa-cmp__facts">
          {FACTS.map((fact) => (
            <li className="aa-cmp__fact" key={fact.label}>
              <small>{fact.label}</small>
              <strong>{fact.value}</strong>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const DAY = [
  { time: "09:00", icon: "gaming", title: "Families and students", text: "The gaming zone and the immersive hall open the day." },
  { time: "12:00", icon: "coffee", title: "Lunch and the coffee house", text: "The food hall, and the coffee ceremony performed daily." },
  { time: "17:00", icon: "immersive", title: "Culture and dining", text: "The signature show, dinner and the early evening programme." },
  { time: "20:00", icon: "stage", title: "Concerts and events", text: "Live music, receptions and side events in the events hall." },
  { time: "23:00", icon: "karaoke", title: "Club and lounges", text: "KTV rooms, the lounge bar and the club until late." },
] as const;

export function DayCycle() {
  return (
    <section className="aa-section aa-day" aria-labelledby="day-title">
      <div className="aa-wrap">
        <Headline className="aa-h2" id="day-title" text="From morning coffee to late night" />
        <p className="aa-lead" data-reveal="">Families and students by day, culture and dining in the evening, music and nightlife after dark. Hours are indicative and subject to licensing.</p>
        <ul className="aa-day__strip">
          {DAY.map((slot) => (
            <li className="aa-day__card" key={slot.time}>
              <span className="aa-day__time">{slot.time}</span>
              <img src={`/assets/icons/${slot.icon}.png`} alt="" width={44} height={44} />
              <strong>{slot.title}</strong>
              <span>{slot.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Partner() {
  return (
    <section className="aa-section aa-partner" id="partner" aria-labelledby="partner-title">
      <div className="aa-partner__grid">
        <div className="aa-partner__left">
          <img src="/assets/img/exterior-clean.jpg" srcSet="/assets/img/exterior-clean-sm.jpg 900w, /assets/img/exterior-clean.jpg 1800w" sizes="(min-width: 900px) 66vw, 100vw" alt="" width={1800} height={1016} loading="lazy" />
          <Headline className="aa-h2" id="partner-title" text="Partner with us" />
          <p className="aa-lead" data-reveal="">Investors, operators, artists and the City. Ad Astra Addis is developed by a new Ethiopian project company, and the investment proposal is available on request.</p>
        </div>
        <div className="aa-partner__right">
          <a className="aa-frame" href={ENQUIRE_MAIL}>
            <i aria-hidden="true" />
            <strong>Enquire</strong>
            <span>hello@adastraaddis.com</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="aa-footer">
      <div className="aa-wrap">
        <div className="aa-footer__row">
          <a className="aa-footer__brand" href="#top">
            <img src={LOGO} alt="" width={26} height={26} />
            <span>Ad Astra Addis</span>
          </a>
          <ul className="aa-footer__links">
            <li><a href="#experiences">Experiences</a></li>
            <li><a href="#cop32">COP32</a></li>
            <li><a href="#partner">Partner</a></li>
          </ul>
        </div>
        <p className="aa-footer__note">Addis Ababa, Ethiopia. Ad Astra Addis is a proposed name, subject to registration. All images are concept renders; the final design follows the detailed design stage.</p>
      </div>
    </footer>
  );
}
