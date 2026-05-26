import type { Metadata } from "next";
import ScrollReveal from "@/components/reactbits/ScrollReveal";
import SpotlightCard from "@/components/reactbits/SpotlightCard";

export const metadata: Metadata = {
  title: "Support — Holy Mood Bible",
  description: "Help, FAQs, and contact for Holy Mood Bible.",
};

const faqs = [
  {
    q: "I tapped the face and nothing happened.",
    a: "Holy Mood Bible fetches the verse live from a public Bible API. If you have no internet connection, the app will quietly fall back to a saved verse and show a small 'Offline' label under the reference. Re-tap once you're back online to fetch a fresh one.",
  },
  {
    q: "Can I change the translation?",
    a: "The default translation is the World English Bible (public domain). Additional translations are on the roadmap. If you want to be notified when they ship, email us at hello@holymoodbible.app.",
  },
  {
    q: "Is there a way to save verses I like?",
    a: "Verse favorites and a quiet mood journal are coming in a future update — visible already as the 'Coming Soon' tabs in the app. We're not rushing them. We'd rather ship them right than ship them early.",
  },
  {
    q: "Do you have an Android version?",
    a: "Not yet. Holy Mood Bible is iOS-first. If demand is high we will consider it; email us if you'd use it.",
  },
  {
    q: "Why are the moods limited to five?",
    a: "Most mood-tracking apps overwhelm. Five gives you enough room to be honest without forcing you to label nuance you might not have words for yet. If your feeling doesn't fit cleanly, pick the closest one — the verses are chosen to work across a range within each mood.",
  },
  {
    q: "Does the app track me?",
    a: "No. We don't use analytics, we don't run ad SDKs, and we don't have a backend that sees your activity. See our Privacy Policy for the full breakdown.",
  },
  {
    q: "I think I found a bug.",
    a: "Please tell us! Email support@holymoodbible.app with what happened, what you expected, and your iOS version and device model if you remember. A screenshot helps a lot.",
  },
];

export default function SupportPage() {
  return (
    <>
      <section className="mx-auto max-w-3xl px-6 pt-20 pb-10">
        <ScrollReveal>
          <p className="text-xs font-semibold tracking-[0.3em] text-sage-mid uppercase">
            Support
          </p>
          <h1 className="font-serif text-5xl font-bold text-sage-deep mt-3">
            How can we help?
          </h1>
          <p className="mt-4 text-sage-deep/75 text-lg">
            Most answers are below. If you don&rsquo;t see yours, email us &mdash; a
            real human will reply.
          </p>
        </ScrollReveal>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-12 grid md:grid-cols-2 gap-5">
        <SpotlightCard>
          <h3 className="font-serif text-xl font-bold text-sage-deep">
            General questions
          </h3>
          <p className="mt-2 text-sage-deep/75">
            <a className="underline" href="mailto:hello@holymoodbible.app">
              hello@holymoodbible.app
            </a>
          </p>
        </SpotlightCard>
        <SpotlightCard>
          <h3 className="font-serif text-xl font-bold text-sage-deep">
            Bug reports
          </h3>
          <p className="mt-2 text-sage-deep/75">
            <a className="underline" href="mailto:support@holymoodbible.app">
              support@holymoodbible.app
            </a>
          </p>
        </SpotlightCard>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-20">
        <ScrollReveal>
          <h2 className="font-serif text-3xl font-bold text-sage-deep mb-8">
            Frequently asked
          </h2>
        </ScrollReveal>
        <div className="space-y-4">
          {faqs.map((f, i) => (
            <ScrollReveal key={f.q} delay={i * 0.04}>
              <details className="group rounded-2xl border border-stone-line/40 bg-cream-card p-6 open:shadow-[0_8px_30px_rgba(67,101,88,0.06)]">
                <summary className="cursor-pointer font-serif text-lg font-semibold text-sage-deep list-none flex items-center justify-between gap-4">
                  {f.q}
                  <span className="text-sage-mid transition-transform group-open:rotate-45 text-2xl leading-none">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sage-deep/75 leading-relaxed">{f.a}</p>
              </details>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="bg-cream-warm/40 py-16">
        <div className="mx-auto max-w-2xl px-6 text-center">
          <ScrollReveal>
            <h2 className="font-serif text-3xl font-bold text-sage-deep">
              Still stuck?
            </h2>
            <p className="mt-3 text-sage-deep/75">
              We read every message. Reply usually within one to two business days.
            </p>
            <a
              href="mailto:support@holymoodbible.app?subject=Holy%20Mood%20Bible%20Support"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-sage-deep text-white px-6 py-3 font-semibold shadow-lg shadow-sage-deep/20"
            >
              Email support
            </a>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
