export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-black/20">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-3 px-5 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>SearchVerse. Text, voice, and visual search in one experience.</p>
        <div className="flex gap-5">
          <a className="transition hover:text-slate-300" href="#features">
            Features
          </a>
          <a className="transition hover:text-slate-300" href="#visual-search">
            Visual Search
          </a>
        </div>
      </div>
    </footer>
  );
}
