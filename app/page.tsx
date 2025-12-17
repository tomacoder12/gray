"use client";

import Navbar from "@/app/components/navbar";
import Countdown from "@/app/components/countdown";

export default function HeroLaunch() {
  return (
    <section className="relative w-full bg-neutral-900">
      {/* Navbar */}
      <Navbar />

      {/* Fullscreen hero */}
      <div className="relative w-full h-screen overflow-hidden bg-neutral-800 shadow-lg">
        <img
          src="/bg.jpg"
          alt="Hero background"
          className="w-full h-full object-cover object-top"
        />

        {/* Soft vignette for readability */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-neutral-900/60 via-transparent to-transparent" />

        {/* Countdown – bottom right as floating widget */}
        <div className="fixed bottom-6 right-6 z-50 w-68 sm:w-96">
          <Countdown />
        </div>
      </div>
    </section>
  );
}
