"use client";
import {
  ArrowRight,
  Brain,
  CheckCircle2,
  FileImage,
  Globe2,
  ImageUp,
  Layers3,
  Mic,
  MonitorSmartphone,
  Search,
  Sparkles,
  Upload,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

const features = [
  {
    label: "01 / Query",
    title: "Text Search",
    description: "Fast, familiar search experience with clean results.",
    icon: Search,
    meta: "Keyboard-ready",
    preview: "Search -> clean results",
  },
  {
    label: "02 / Voice",
    title: "Voice Search",
    description: "Speak naturally and instantly search through voice input.",
    icon: Mic,
    meta: "Natural input",
    preview: "Speak -> instant query",
  },
  {
    label: "03 / Lens",
    title: "Visual Search",
    description: "Upload an image and discover related matches.",
    icon: ImageUp,
    meta: "Image-first",
    preview: "Upload -> visual matches",
  },
  {
    label: "04 / Model",
    title: "AI Image Analysis",
    description:
      "TensorFlow.js understands image content and generates the top query.",
    icon: Brain,
    meta: "On-device scan",
    preview: "TensorFlow.js -> top query",
  },
  {
    label: "05 / Results",
    title: "SearchAPI.io Results",
    description:
      "Fetch visually relevant related images quickly and accurately.",
    icon: Globe2,
    meta: "Related images",
    preview: "SearchAPI.io -> image set",
  },
  {
    label: "06 / Surface",
    title: "Responsive UI",
    description: "Built for desktop, tablet, and mobile experiences.",
    icon: MonitorSmartphone,
    meta: "Adaptive layout",
    preview: "Desktop / tablet / mobile",
  },
];

function SearchBar() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedQuery = query.trim();

    if (trimmedQuery) {
      window.location.href = `https://www.google.com/search?q=${encodeURIComponent(
        trimmedQuery
      )}`;
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="premium-search-bar mx-auto mt-9 flex w-full max-w-3xl flex-col gap-3 border border-blue-300/20 bg-slate-950/55 p-2 backdrop-blur-xl transition hover:border-blue-300/35 sm:flex-row sm:items-center"
    >
      <div className="flex min-h-14 flex-1 items-center gap-3 px-3">
        <Search className="h-5 w-5 shrink-0 text-slate-400" />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Ask anything..."
          className="h-12 w-full bg-transparent text-base text-slate-100 outline-none placeholder:text-slate-500"
          aria-label="Search anything"
        />
      </div>

      <div className="flex gap-2 px-1 pb-1 sm:px-0 sm:pb-0">
        <button
          type="button"
          onClick={() => router.push("/microphone")}
          title="Search by voice"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-slate-300 transition hover:border-blue-300/30 hover:bg-blue-500/10 hover:text-blue-200"
        >
          <Mic className="h-5 w-5" />
        </button>
        <Link
          href="/googlelens"
          title="Search by image"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-slate-300 transition hover:border-blue-300/30 hover:bg-blue-500/10 hover:text-blue-200"
        >
          <ImageUp className="h-5 w-5" />
        </Link>
        <button
          type="submit"
          className="flex h-12 flex-1 items-center justify-center gap-2 rounded-2xl bg-blue-500 px-5 text-sm font-semibold text-white shadow-xl transition hover:bg-blue-400 sm:flex-none"
        >
          Search
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}

function HeroSection() {
  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col items-center px-5 pb-12 pt-16 text-center sm:pt-20 lg:pt-24">
      <div className="inline-flex items-center gap-2 rounded-full border border-blue-300/15 bg-blue-300/10 px-4 py-2 text-sm text-blue-100/80 shadow-lg">
        <Sparkles className="h-4 w-4 text-blue-300" />
        Text, voice, and image search in one calm workspace
      </div>

      <h1 className="handwritten-heading mt-8 max-w-5xl text-6xl leading-none text-white sm:text-7xl md:text-8xl lg:text-9xl">
        Search anything,{" "}
        <span className="your-way-mark ml-0 mt-3 inline-block text-blue-400 sm:ml-5 sm:mt-0">
          your way
        </span>
      </h1>

      <p className="mt-7 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
        Text search. Voice input. Visual discovery powered by{" "}
        <span className="font-semibold text-blue-300">TensorFlow.js</span> and{" "}
        <span className="font-semibold text-blue-300">SearchAPI.io</span>.
      </p>

      <SearchBar />
    </section>
  );
}

function FeatureCard({ feature }) {
  const Icon = feature.icon;

  return (
    <article className="feature-tile group relative overflow-hidden rounded-3xl border border-white/10 bg-slate-950/70 p-5 shadow-2xl backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-blue-200/25 hover:bg-slate-950">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-br from-blue-300/10 via-white/5 to-transparent opacity-80 transition duration-300 group-hover:opacity-100" />
      <div className="feature-tile-grid pointer-events-none absolute inset-0 opacity-25" />

      <div className="relative flex items-start justify-between gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-200/15 bg-white/5 text-blue-200 shadow-inner">
          <Icon className="h-5 w-5" />
        </div>
        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-400">
          {feature.meta}
        </span>
      </div>

      <div className="relative mt-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-blue-200/60">
          {feature.label}
        </p>
        <h3 className="mt-3 text-xl font-semibold text-slate-50">
          {feature.title}
        </h3>
      </div>

      <p className="relative mt-3 min-h-12 text-sm leading-6 text-slate-400">
        {feature.description}
      </p>

      <div className="relative mt-6 rounded-2xl border border-white/10 bg-black/20 p-3 shadow-inner">
        <div className="mb-3 flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-blue-300/70" />
          <span className="h-1.5 w-1.5 rounded-full bg-slate-500/50" />
          <span className="h-1.5 w-1.5 rounded-full bg-slate-600/40" />
        </div>
        <div className="flex items-center justify-between gap-3 text-xs text-slate-400">
          <span>{feature.preview}</span>
          <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-200/70" />
        </div>
      </div>
    </article>
  );
}

function FeaturesSection() {
  return (
    <section id="features" className="mx-auto w-full max-w-6xl px-5 py-14">
      <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-300/80">
            Core modes
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
            One search layer for every input.
          </h2>
        </div>
        <p className="max-w-md text-sm leading-6 text-slate-400">
          A focused product surface for the features already inside the app.
        </p>
      </div>

      <div className="rounded-3xl border border-white/10 bg-white/5 p-2 shadow-2xl">
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <FeatureCard key={feature.title} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  );
}

function UploadPreview() {
  const pipeline = [
    "TensorFlow.js scan",
    "Query generated",
    "Related images",
  ];

  return (
    <section
      id="visual-search"
      className="mx-auto w-full max-w-6xl px-5 pb-20 pt-12"
    >
      <div className="upload-shell relative overflow-hidden rounded-3xl border border-white/10 bg-slate-950 p-4 shadow-2xl">
        <div className="pointer-events-none absolute right-12 top-8 h-40 w-40 rounded-full bg-blue-400/10 blur-3xl" />
        <div className="upload-shell-grid pointer-events-none absolute inset-0 opacity-30" />

        <div className="relative rounded-3xl border border-white/10 bg-slate-950/50 p-5 shadow-inner sm:p-8">
          <div className="grid gap-8 lg:grid-cols-5 lg:items-center">
            <div className="max-w-lg lg:col-span-2">
              <p className="text-sm font-semibold uppercase tracking-widest text-blue-300/80">
                Visual search preview
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
                Upload an image. Let the search pipeline do the rest.
              </h2>
              <p className="mt-4 text-sm leading-7 text-slate-400">
                Visual search that feels direct: upload, classify, generate a
                query, and pull related results.
              </p>

              <div className="mt-7 grid gap-3">
                {pipeline.map((step, index) => (
                  <div
                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300"
                    key={step}
                  >
                    <span className="flex h-7 w-7 items-center justify-center rounded-full border border-blue-200/15 bg-blue-300/10 text-xs font-semibold text-blue-200">
                      {index + 1}
                    </span>
                    {step}
                  </div>
                ))}
              </div>
            </div>

            <div className="relative lg:col-span-3">
              <div className="absolute -left-3 top-8 hidden rounded-2xl border border-white/10 bg-slate-950/90 px-4 py-3 text-xs text-slate-300 shadow-xl backdrop-blur lg:block">
                <div className="flex items-center gap-2">
                  <Layers3 className="h-4 w-4 text-blue-200" />
                  Lens-ready
                </div>
              </div>
              <div className="absolute -right-3 bottom-10 hidden rounded-2xl border border-white/10 bg-slate-950/90 px-4 py-3 text-xs text-slate-300 shadow-xl backdrop-blur lg:block">
                <div className="flex items-center gap-2">
                  <Globe2 className="h-4 w-4 text-blue-200" />
                  SearchAPI.io
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-black/25 p-3 shadow-2xl">
                <div className="rounded-2xl border border-white/10 bg-slate-950/80 p-4">
                  <div className="mb-4 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-slate-100">
                        Image intake
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        PNG, JPG, WEBP
                      </p>
                    </div>
                    <span className="rounded-full border border-blue-200/15 bg-blue-300/10 px-3 py-1 text-xs text-blue-100">
                      Ready
                    </span>
                  </div>

                  <div className="group/dropzone rounded-2xl border border-dashed border-blue-100/20 bg-slate-950/80 p-4 transition hover:border-blue-100/40 hover:bg-slate-950 focus-within:border-blue-200/50">
                    <div className="grid gap-4 sm:grid-cols-2 sm:items-center">
                      <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-3 shadow-inner">
                        <div className="image-preview-frame rounded-xl border border-white/10 bg-slate-900 p-3">
                          <div className="flex h-full flex-col justify-between rounded-lg bg-black/20 p-3">
                            <div className="flex items-center justify-between">
                              <FileImage className="h-5 w-5 text-slate-500" />
                              <span className="rounded-full bg-blue-300/10 px-2 py-1 text-xs text-blue-100/80">
                                preview
                              </span>
                            </div>
                            <div className="space-y-2">
                              <div className="h-2 w-3/4 rounded-full bg-slate-600/45" />
                              <div className="h-2 w-1/2 rounded-full bg-slate-700/45" />
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="text-center sm:text-left">
                        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-200/15 bg-white/5 text-blue-200 sm:mx-0">
                          <Upload className="h-6 w-6" />
                        </div>

                        <Link
                          href="/googlelens"
                          className="inline-flex items-center justify-center rounded-2xl bg-blue-500 px-8 py-3.5 text-sm font-semibold text-white shadow-xl outline-none transition hover:-translate-y-0.5 hover:bg-blue-400 focus-visible:ring-2 focus-visible:ring-blue-200/70 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                        >
                          Upload Image
                        </Link>

                        <p className="mt-4 text-sm text-slate-400">
                          Drag & drop or{" "}
                          <span className="font-medium text-blue-200">
                            browse
                          </span>
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 grid gap-3 sm:grid-cols-3">
                    {pipeline.map((step, index) => (
                      <div
                        className="rounded-2xl border border-white/10 bg-white/5 p-3"
                        key={step}
                      >
                        <div className="mb-3 flex items-center justify-between">
                          <span className="h-1.5 w-1.5 rounded-full bg-blue-200/70" />
                          <span className="text-xs uppercase tracking-widest text-slate-600">
                            0{index + 1}
                          </span>
                        </div>
                        <p className="text-xs leading-5 text-slate-300">
                          {step}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 grid gap-3 text-sm text-slate-300 sm:grid-cols-2">
                    <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/20 px-4 py-3">
                      <Brain className="h-4 w-4 text-blue-200" />
                      Analyze with TensorFlow.js
                    </div>
                    <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/20 px-4 py-3">
                      <Zap className="h-4 w-4 text-blue-200" />
                      Find related images with SearchAPI.io
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Main() {
  return (
    <main className="relative z-10">
      <HeroSection />
      <FeaturesSection />
      <UploadPreview />
    </main>
  );
}
