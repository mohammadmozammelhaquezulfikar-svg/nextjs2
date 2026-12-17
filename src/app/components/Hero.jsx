import { ArrowDown } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="grid items-center gap-10 px-6 py-16 md:grid-cols-2 md:px-12">
      <div>
        <p className="mb-4 text-sm font-semibold tracking-widest text-[#ccff00]">
          WORKOUT LIBRARY
        </p>

        <h1 className="mb-6 text-4xl font-bold uppercase leading-tight md:text-6xl">
          Train with intent. Log every set.
        </h1>

        <p className="mb-8 max-w-md text-zinc-400">
          FitLog is a dark, no-nonsense gym companion: pick a lift, lock it into
          today&apos;s plan, and watch the week&apos;s work add up.
        </p>

        <a
          href="#library"
          className="inline-flex items-center gap-2 rounded-md bg-[#ccff00] px-6 py-3 font-semibold text-black"
        >
          BROWSE WORKOUTS
          <ArrowDown size={18} />
        </a>
      </div>
<div className="relative h-64 md:h-96">
  <Image
    src="/banner.png"
    alt="FitLog workout banner"
    fill
    priority
    className="rounded-lg object-contain"
  />
</div>
    </section>
  );
}