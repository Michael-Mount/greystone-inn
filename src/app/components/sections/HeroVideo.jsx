"use client";

import { useEffect, useMemo, useRef, useState } from "react";

export default function HeroVideo({ video, poster }) {
  const videoRef = useRef(null);
  const [ready, setReady] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  const src = useMemo(() => {
    if (!video) return "";
    return process.env.NODE_ENV === "development"
      ? `${video}?cb=${Date.now()}`
      : video;
  }, [video]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateMotionPref = (event) => {
      setReduceMotion(event.matches);
    };

    setReduceMotion(mediaQuery.matches);
    mediaQuery.addEventListener("change", updateMotionPref);

    return () => {
      mediaQuery.removeEventListener("change", updateMotionPref);
    };
  }, []);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || !src) return;

    setReady(false);

    if (reduceMotion) return;

    const tryPlay = async () => {
      try {
        vid.muted = true;
        vid.defaultMuted = true;
        vid.playsInline = true;

        const playPromise = vid.play();
        if (playPromise !== undefined) {
          await playPromise;
        }
      } catch (err) {
        console.log("HeroVideo play() blocked/failed:", err);
      }
    };

    if (vid.readyState >= 2) {
      setReady(true);
      tryPlay();
      return;
    }

    tryPlay();
  }, [src, reduceMotion]);

  const handleReady = () => {
    setReady(true);

    const vid = videoRef.current;
    if (!vid || reduceMotion) return;

    vid.play().catch((err) => {
      console.log("HeroVideo play after ready failed:", err);
    });
  };

  const handleError = () => {
    const v = videoRef.current;
    if (!v) return;

    console.log("HeroVideo ERROR", {
      currentSrc: v.currentSrc,
      networkState: v.networkState,
      readyState: v.readyState,
      error: v.error,
    });
  };

  return (
    <section className="relative m-0 flex h-screen w-screen items-end justify-center overflow-hidden bg-black p-0">
      {poster && (
        <img
          className={`absolute inset-0 z-0 h-full w-full object-cover transition-opacity duration-300 ${
            ready ? "opacity-0" : "opacity-100"
          }`}
          src={poster}
          alt=""
          aria-hidden="true"
          loading="eager"
          decoding="async"
        />
      )}

      <video
        ref={videoRef}
        className={`absolute inset-0 z-1 h-full w-full object-cover transition-opacity duration-700 ${
          ready ? "opacity-100" : "opacity-0"
        }`}
        autoPlay={!reduceMotion}
        muted
        defaultMuted
        loop
        playsInline
        preload="metadata"
        poster={poster || undefined}
        onLoadedData={handleReady}
        onCanPlay={handleReady}
        onError={handleError}
      >
        <source src={src} type="video/mp4" />
      </video>

      <div className="absolute inset-0 z-3  bg-linear-to-t from-black/50 to-transparent" />

      <div className="relative z-3">{/* hero content goes here */}</div>
    </section>
  );
}
