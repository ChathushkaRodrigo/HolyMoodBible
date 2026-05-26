import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-stone-line/30 bg-cream">
      <div className="mx-auto max-w-6xl px-6 py-10 flex flex-col md:flex-row gap-6 md:items-center md:justify-between">
        <div>
          <p className="font-serif text-lg text-sage-deep font-bold">Holy Mood Bible</p>
          <p className="text-sm text-sage-deep/60">A quiet place to begin.</p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-sage-deep/80">
          <Link href="/privacy" className="hover:text-sage-deep">
            Privacy Policy
          </Link>
          <Link href="/support" className="hover:text-sage-deep">
            Support
          </Link>
          <a
            href="mailto:hello@holymoodbible.app"
            className="hover:text-sage-deep"
          >
            hello@holymoodbible.app
          </a>
        </div>
        <p className="text-xs text-sage-deep/50">
          © {new Date().getFullYear()} Holy Mood Bible
        </p>
      </div>
    </footer>
  );
}
