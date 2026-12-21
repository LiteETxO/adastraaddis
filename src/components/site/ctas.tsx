/** Bespoke CTAs for the journey layer. Each has its own interaction identity. */

const ENQUIRE_MAIL = "mailto:hello@adastraaddis.com?subject=Ad%20Astra%20Addis%20enquiry";

export function HeroEnquire() {
  return (
    <a className="aa-hero-cta" href={ENQUIRE_MAIL}>
      Enquire
      <svg aria-hidden="true" viewBox="0 0 56 24">
        <path className="aa-hero-cta__path" d="M2 12 L24 12 L30 5 L36 12 L52 12" />
        <path className="aa-hero-cta__arrow" d="M0 -4 L6 0 L0 4 Z" />
      </svg>
    </a>
  );
}

export function PartnerThread() {
  return (
    <a className="aa-thread" href="#partner">
      Partner with us
      <svg aria-hidden="true" viewBox="0 0 140 10" preserveAspectRatio="none">
        <path d="M0 5 Q 8 0 16 5 T 32 5 T 48 5 T 64 5 T 80 5 T 96 5 T 112 5 T 128 5 T 144 5" />
      </svg>
    </a>
  );
}

export { ENQUIRE_MAIL };
