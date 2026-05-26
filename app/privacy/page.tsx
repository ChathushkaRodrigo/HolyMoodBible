import type { Metadata } from "next";
import ScrollReveal from "@/components/reactbits/ScrollReveal";

export const metadata: Metadata = {
  title: "Privacy Policy — Holy Mood Bible",
  description: "How Holy Mood Bible handles (and doesn't handle) your information.",
};

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl px-6 py-20">
      <ScrollReveal>
        <p className="text-xs font-semibold tracking-[0.3em] text-sage-mid uppercase">
          Privacy
        </p>
        <h1 className="font-serif text-5xl font-bold text-sage-deep mt-3">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sage-deep/60 text-sm">Last updated: May 26, 2026</p>
      </ScrollReveal>

      <div className="mt-10 max-w-none text-sage-deep/85 leading-relaxed space-y-8 text-[17px]">
        <Section title="The short version">
          Holy Mood Bible does not require an account, does not run analytics, and
          does not sell or share your data. Your selected mood, your reading
          history, and any notes you keep stay on your device. The only network
          call the app makes is to a public Bible text API to fetch the verse you
          tap for &mdash; and that request contains nothing about you.
        </Section>

        <Section title="What we collect">
          <p>
            <strong>Nothing personal.</strong> The app does not ask for your name,
            email, phone number, age, or location. There is no sign-up, no
            profile, and no login.
          </p>
          <p className="mt-3">
            <strong>On-device data only.</strong> Your last selected mood and any
            verses you favorite (when that feature ships) are stored in your
            device&rsquo;s local storage. We never see or transmit this data. If
            you delete the app, this data is removed with it.
          </p>
        </Section>

        <Section title="Network requests we make">
          When you tap the face to receive a verse, the app sends a request to{" "}
          <a
            className="underline"
            href="https://bible-api.com"
            target="_blank"
            rel="noreferrer"
          >
            bible-api.com
          </a>
          , a free public API that returns the text of a Bible passage in the
          World English Bible translation. The request contains only the verse
          reference (for example, <code>isaiah+40:31</code>). It does not include
          any identifier for you or your device. We do not control or operate
          bible-api.com; see their site for their own practices.
        </Section>

        <Section title="Crash logs and diagnostics">
          If you have enabled &ldquo;Share with App Developers&rdquo; in iOS
          Settings &rarr; Privacy &amp; Security &rarr; Analytics &amp;
          Improvements, Apple may share anonymized crash reports with us to help
          us fix bugs. These reports never contain personal information. You can
          turn this off in iOS Settings at any time.
        </Section>

        <Section title="What we do not do">
          <ul className="list-disc pl-6 space-y-1.5">
            <li>
              We do not use third-party analytics (no Google Analytics, no
              Mixpanel, no Firebase Analytics).
            </li>
            <li>We do not show advertising and do not work with ad networks.</li>
            <li>We do not track you across other apps or websites.</li>
            <li>We do not sell, rent, or share data with anyone.</li>
            <li>
              We do not use cookies on this website beyond what is strictly
              required to deliver the page.
            </li>
          </ul>
        </Section>

        <Section title="Children's privacy">
          The app is suitable for all ages and does not collect any data that
          would implicate the Children&rsquo;s Online Privacy Protection Act
          (COPPA) or the UK&rsquo;s Age-Appropriate Design Code. Because we
          collect no personal data from anyone, we collect none from children.
        </Section>

        <Section title="Your rights">
          Because we hold no data about you, there is nothing for us to export,
          correct, or delete on request. If you would like to remove the local
          data the app keeps on your device, delete the app or use iOS Settings
          &rarr; General &rarr; iPhone Storage &rarr; Holy Mood Bible &rarr;
          Delete App.
        </Section>

        <Section title="Changes to this policy">
          If our practices change &mdash; for instance, if we add an optional
          cloud-sync feature in a future version &mdash; we will update this
          page and the &ldquo;Last updated&rdquo; date above, and we will not
          apply any new collection retroactively to existing users without an
          in-app notice.
        </Section>

        <Section title="Contact">
          Questions, concerns, or a privacy request? Email{" "}
          <a className="underline" href="mailto:privacy@holymoodbible.app">
            privacy@holymoodbible.app
          </a>
          . We aim to respond within five business days.
        </Section>
      </div>
    </article>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <ScrollReveal>
      <section>
        <h2 className="font-serif text-2xl font-bold text-sage-deep mb-3">
          {title}
        </h2>
        <div>{children}</div>
      </section>
    </ScrollReveal>
  );
}
