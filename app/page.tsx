import Aurora from "@/components/reactbits/Aurora";
import SplitText from "@/components/reactbits/SplitText";
import ShinyText from "@/components/reactbits/ShinyText";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import ScrollReveal from "@/components/reactbits/ScrollReveal";
import Magnet from "@/components/reactbits/Magnet";
import MoodFace from "@/components/MoodFace";

const features = [
  {
    title: "Five moods, met honestly",
    body: "Joyful, Anxious, Sad, Angry, Weary. Pick the one that fits — no streaks, no badges.",
  },
  {
    title: "A verse for this moment",
    body: "Tap the face. Receive a verse from the World English Bible, paced for reading not for scrolling.",
  },
  {
    title: "Quiet by design",
    body: "No ads, no tracking, no account. Cream backgrounds, soft haptics, and room to breathe.",
  },
];

const moods = ["joyful", "anxious", "sad", "angry", "weary"] as const;

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <Aurora />
        <div className="relative mx-auto max-w-6xl px-6 pt-20 pb-28 md:pt-28 md:pb-36 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-xs font-semibold tracking-[0.3em] text-sage-mid uppercase mb-4">
              <ShinyText>Now on iOS</ShinyText>
            </p>
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-sage-deep leading-[1.05]">
              <SplitText text="A quiet place" />
              <br />
              <SplitText text="to begin." delay={0.35} />
            </h1>
            <p className="mt-6 text-lg text-sage-deep/75 max-w-md leading-relaxed">
              Holy Mood Bible meets you where you are. Choose how you feel, tap the
              face, and receive a verse for this moment.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Magnet>
                <a
                  href="https://apps.apple.com/app/holy-mood-bible/idXXXXXXXXX"
                  className="inline-flex items-center gap-2 rounded-full bg-sage-deep text-white px-6 py-3 font-semibold shadow-lg shadow-sage-deep/20 hover:shadow-xl hover:shadow-sage-deep/30 transition-shadow"
                >
                  Download on the App Store
                </a>
              </Magnet>
              <a
                href="#features"
                className="inline-flex items-center gap-2 rounded-full border border-sage-deep/30 text-sage-deep px-6 py-3 font-semibold hover:bg-sage-soft/30 transition-colors"
              >
                See how it works
              </a>
            </div>
          </div>
          <div className="flex justify-center">
            <MoodFace mood="joyful" size={300} />
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="mx-auto max-w-6xl px-6 py-20">
        <ScrollReveal>
          <h2 className="font-serif text-4xl font-bold text-sage-deep">
            Designed for stillness.
          </h2>
          <p className="mt-3 max-w-xl text-sage-deep/70">
            Not another habit tracker. A space that returns you to scripture
            without asking for your attention in return.
          </p>
        </ScrollReveal>
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <ScrollReveal key={f.title} delay={i * 0.1}>
              <SpotlightCard>
                <h3 className="font-serif text-xl font-bold text-sage-deep">
                  {f.title}
                </h3>
                <p className="mt-3 text-sage-deep/75 leading-relaxed">{f.body}</p>
              </SpotlightCard>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* MOODS */}
      <section className="bg-cream-warm/40 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <ScrollReveal>
            <h2 className="font-serif text-4xl font-bold text-sage-deep">
              The face <ShinyText>morphs</ShinyText> with you.
            </h2>
            <p className="mt-3 max-w-xl text-sage-deep/70">
              Every mood reshapes the face. Tap it, and the verse arrives —
              fetched live from the open World English Bible.
            </p>
          </ScrollReveal>
          <div className="mt-14 flex flex-wrap justify-center gap-10">
            {moods.map((m, i) => (
              <ScrollReveal key={m} delay={i * 0.08}>
                <div className="text-center">
                  <MoodFace mood={m} size={140} />
                  <p className="mt-4 font-semibold text-sage-deep capitalize">{m}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* QUOTE */}
      <section className="mx-auto max-w-3xl px-6 py-24 text-center">
        <ScrollReveal>
          <p className="font-serif text-3xl md:text-4xl text-sage-deep leading-snug">
            &ldquo;Be still, and know that I am God.&rdquo;
          </p>
          <p className="mt-4 text-sm tracking-[0.25em] text-sage-mid font-semibold">
            PSALM 46:10
          </p>
        </ScrollReveal>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden">
        <Aurora />
        <div className="relative mx-auto max-w-3xl px-6 py-20 text-center">
          <ScrollReveal>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-sage-deep">
              Begin where you are.
            </h2>
            <p className="mt-4 text-sage-deep/75">Free. No account. No noise.</p>
            <Magnet>
              <a
                href="https://apps.apple.com/app/holy-mood-bible/idXXXXXXXXX"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-sage-deep text-white px-7 py-3.5 font-semibold shadow-lg"
              >
                Download on the App Store
              </a>
            </Magnet>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
