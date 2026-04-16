"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Stamp from "../../../../public/images/stamp/stamp.png";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Introduction({ title, content }) {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      const elements = gsap.utils.toArray(
        ".intro-animate",
        containerRef.current,
      );

      gsap.from(elements, {
        y: 18,
        opacity: 0,
        duration: 1.2,
        ease: "power1.out",
        stagger: 0.85,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 72%",
          toggleActions: "play none none none",
        },
      });
    },
    { scope: containerRef },
  );

  return (
    <section
      aria-labelledby="intro-heading"
      ref={containerRef}
      className="flex flex-col items-center gap-4 px-5 pt-12 sm:px-8 sm:pt-40"
    >
      <div className="intro-animate max-w-xl text-center text-[#004051]">
        <h1
          id="intro-heading"
          className="mt-3 text-2xl font-serif leading-tight sm:text-3xl md:text-4xl"
        >
          {title}
        </h1>
        <p className="mt-4 text-base leading-7 sm:text-lg md:text-xl">
          {content}
        </p>
      </div>

      <div className="intro-animate self-end">
        <Image
          src={Stamp}
          alt="A stamp that indicates Greystone Inn was founded in 1915"
          loading="lazy"
          className="w-32 opacity-55 sm:w-56 md:w-92 lg:w-136 h-auto"
        />
      </div>
    </section>
  );
}
