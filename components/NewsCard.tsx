"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const slides = [
  {
    image: "/carousal1.jpg",
    title: "Latest News & Updates",
    body: "Get ready for an unforgettable experience at the TechForward Summit 2024, happening on Saturday, January 20th, 2024 at the Eko Convention Centre, Lagos, Nigeria. This event brings together tech enthusiasts, professionals, and innovators for a day of insightful talks, networking opportunities, and hands-on workshops.",
  },
  {
    image: "/carousal2.jpg",
    title: "Upcoming Highlights",
    body: "Don't miss our keynote speakers and panel discussions featuring industry leaders from across Africa and beyond. Register now to secure your spot at one of the most anticipated tech events of the year.",
  },
  {
    image: "/carousal3.jpg",
    title: "Workshops & Networking",
    body: "Join hands-on workshops designed for developers, designers, and entrepreneurs. Connect with like-minded professionals and build relationships that will last beyond the event.",
  },
];

export default function NewsCard() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[current];

  return (
    <div className="relative flex flex-col justify-end overflow-hidden rounded-[10px]">
      {/* Aspect-ratio container (16:9) using padding-bottom trick or explicit height */}
      <div className="relative w-full" style={{ paddingBottom: '56.25%' }}> {/* 16:9 */}
        <Image
          src={slide.image}
          alt={slide.title}
          fill
          className="object-cover transition-opacity duration-700"
          priority
          sizes="(max-width: 768px) 100vw, 50vw" // adjust as needed
          style={{ objectPosition: 'top' }} // always show top, crop bottom if needed
        />

        {/* Bottom gradient over the image */}
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/70 to-transparent z-[1]" />

        {/* Prev Arrow */}
        <button
          onClick={() => setCurrent((prev) => (prev - 1 + slides.length) % slides.length)}
          className="absolute left-3 top-1/2 z-20 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#2d2060] shadow-md hover:bg-white/90 transition text-base font-bold"
        >
          ‹
        </button>

        {/* Next Arrow */}
        <button
          onClick={() => setCurrent((prev) => (prev + 1) % slides.length)}
          className="absolute right-3 top-1/2 z-20 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#2d2060] shadow-md hover:bg-white/90 transition text-base font-bold"
        >
          ›
        </button>

        {/* Text content overlaid */}
        <div className="absolute inset-x-0 bottom-0 z-10 p-4">
          <span className="mb-[6px] inline-block rounded-[5px] bg-white/15 px-2 py-[3px] text-[10px] text-white">
            {slide.title}
          </span>
          <p className="text-[11px] leading-relaxed text-white/85">
            {slide.body}
          </p>

          {/* Dots */}
          <div className="mt-3 flex items-center justify-center gap-1">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`h-[5px] rounded-full transition-all duration-300 ${
                  i === current ? "w-4 bg-white" : "w-[5px] bg-white/30"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}