import Link from "next/link";

export default function Nav() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-cream/80 border-b border-stone-line/30">
      <div className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
        <Link href="/" className="font-serif text-xl font-bold text-sage-deep">
          Holy Mood Bible
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium text-sage-deep/80">
          <Link href="/#features" className="hover:text-sage-deep hidden sm:inline">
            Features
          </Link>
          <Link href="/support" className="hover:text-sage-deep">
            Support
          </Link>
          <Link href="/privacy" className="hover:text-sage-deep">
            Privacy
          </Link>
          <a
            href="https://apps.apple.com/app/holy-mood-bible/idXXXXXXXXX"
            className="rounded-full bg-sage-deep text-white px-4 py-2 text-sm font-semibold shadow-sm hover:shadow-md transition-shadow"
          >
            Get the app
          </a>
        </nav>
      </div>
    </header>
  );
}
