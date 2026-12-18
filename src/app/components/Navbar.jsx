"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { usePlan } from "../context/PlanContext";

export default function Navbar() {
  const pathname = usePathname();
  const { plan, saved } = usePlan();

  const linkClass = (path) =>
    pathname === path
      ? "text-[#ccff00] border-b-2 border-[#ccff00] pb-1"
      : "text-white pb-1";

  return (
    <nav className="flex items-center justify-between bg-[#0a0a0a] px-6 py-4 text-white">
      <Link href="/" className="flex items-center gap-2 text-xl font-bold text-white">
        <Image src="/logo.png" alt="FitLog logo" width={32} height={32} />
        FITLOG
      </Link>

      <div className="flex gap-6">
        <Link href="/" className={linkClass("/")}>
          Workout
        </Link>
        <Link href="/my-plan" className={linkClass("/my-plan")}>
          My Plan
        </Link>
      </div>

      <div className="flex gap-2">
        <Link
          href="/my-plan"
          className="rounded-full bg-[#ccff00] px-3 py-1 text-sm font-semibold text-black"
        >
          Plan {plan.length}
        </Link>
        <Link
          href="/my-plan"
          className="rounded-full border border-white px-3 py-1 text-sm"
        >
          Saved {saved.length}
        </Link>
      </div>
    </nav>
  );
}