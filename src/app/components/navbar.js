import { ImageUp, Mic, Sparkles } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="relative z-20 mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-6 text-slate-100 sm:px-8">
      <Link href="/" className="flex items-center gap-3" aria-label="SearchVerse home">
        <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-blue-300/20 bg-blue-400/10 text-blue-300 shadow-lg">
          <Sparkles className="h-5 w-5" />
        </span>
        <span className="text-xl font-semibold">
          SearchVerse
        </span>
      </Link>

      <nav className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 p-1 text-sm text-slate-300 backdrop-blur sm:flex">
        <a
          href="#visual-search"
          className="rounded-full px-4 py-2 transition hover:bg-white/10 hover:text-white"
        >
          Visual
        </a>
        <a
          href="#features"
          className="rounded-full px-4 py-2 transition hover:bg-white/10 hover:text-white"
        >
          Features
        </a>
      </nav>

      <div className="flex items-center gap-2">
        <Link
          href="/microphone"
          title="Open voice search"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:border-blue-300/30 hover:text-blue-200"
        >
          <Mic className="h-4 w-4" />
        </Link>
        <Link
          href="/googlelens"
          title="Open visual search"
          className="hidden h-10 items-center gap-2 rounded-full bg-blue-500 px-4 text-sm font-semibold text-white shadow-lg transition hover:bg-blue-400 sm:flex"
        >
          <ImageUp className="h-4 w-4" />
          Lens
        </Link>
      </div>
    </header>
  );
}
