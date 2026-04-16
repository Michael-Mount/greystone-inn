"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function ThreeImageGallery({
  image1,
  alt1,
  image2,
  alt2,
  image3,
  alt3,
}) {
  const galleryRef = useRef(null);

  useGSAP(
    () => {
      gsap.from(".gallery-image", {
        y: 24,
        opacity: 0,
        duration: 1,
        ease: "power2.out",
        stagger: 0.12,
        scrollTrigger: {
          trigger: galleryRef.current,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });
    },
    { scope: galleryRef },
  );

  const imageWrapper = "gallery-image relative aspect-square overflow-hidden";
  const imageStyle =
    "object-cover transition-transform duration-500 hover:scale-105";
  const imageSizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw";

  return (
    <section ref={galleryRef} className="w-full">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className={imageWrapper}>
          <Image
            src={image1}
            alt={alt1}
            fill
            sizes={imageSizes}
            className={imageStyle}
          />
        </div>

        <div className={imageWrapper}>
          <Image
            src={image2}
            alt={alt2}
            fill
            sizes={imageSizes}
            className={imageStyle}
          />
        </div>

        <div className={imageWrapper}>
          <Image
            src={image3}
            alt={alt3}
            fill
            sizes={imageSizes}
            className={imageStyle}
          />
        </div>
      </div>
    </section>
  );
}
