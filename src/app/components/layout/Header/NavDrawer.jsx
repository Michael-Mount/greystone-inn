"use client";

import { useCallback, useEffect, useLayoutEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";

const navItems = [
  {
    title: "Stay",
    path: "/stay",
    links: [
      { label: "Rooms", path: "/rooms" },
      { label: "Mansion Rooms", path: "/mansion" },
      { label: "Hillmont Rooms", path: "/hillmont" },
      { label: "Lakeside Cottage", path: "/cottage" },
      { label: "Rentals", path: "/rentals" },
      { label: "Packages And Offers", path: "/packages" },
      { label: "Amenities", path: "/amenities" },
    ],
  },
  {
    title: "Dine",
    path: "/",
    links: [
      { label: "The Restaurant", path: "/dine/the-restaurant" },
      { label: "Mansion Bar", path: "/dine/mansion-bar" },
      {
        label: "Reserve A Table",
        path: "https://www.opentable.com/booking/restref/availability?correlationId=e482b9fb-adcc-46d2-8ab3-2ef19c011bd0&restRef=1042366",
      },
    ],
  },
  {
    title: "Spa & Wellness",
    path: "/spa",
    links: [],
  },
  {
    title: "Activities & Adventures",
    path: "/activities",
    links: [
      { label: "Explore", path: "/explore" },
      { label: "Lake Experiences", path: "/experience" },
    ],
  },
  {
    title: "Greystone Weddings",
    path: "/weddings",
    links: [],
  },
  {
    title: "Meetings & Events",
    path: "/social-corporate-events",
    links: [{ label: "Corporate Travel", path: "/corporate-travel" }],
  },
  {
    title: "Our Story",
    path: "/our-story",
    links: [
      { label: "Our History", path: "/our-history" },
      { label: "Press", path: "/press" },
    ],
  },
  {
    title: "Gift Cards",
    path: "/gift-cards",
    links: [],
  },
  {
    title: "Gallery",
    path: "/gallery",
    links: [],
  },
];

export default function NavDrawer({ isOpen, onClose }) {
  const overlayRef = useRef(null);
  const sectionRefs = useRef([]);
  const footerRef = useRef(null);
  const timelineRef = useRef(null);

  const addToSectionRefs = useCallback((el) => {
    if (el && !sectionRefs.current.includes(el)) {
      sectionRefs.current.push(el);
    }
  }, []);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(overlayRef.current, {
        autoAlpha: 0,
        pointerEvents: "none",
      });

      gsap.set(sectionRefs.current, {
        y: 24,
        autoAlpha: 0,
      });

      gsap.set(footerRef.current, {
        y: 12,
        autoAlpha: 0,
      });

      const tl = gsap.timeline({ paused: true });

      tl.to(overlayRef.current, {
        autoAlpha: 1,
        pointerEvents: "auto",
        duration: 0.35,
        ease: "power2.out",
      })
        .to(
          sectionRefs.current,
          {
            y: 0,
            autoAlpha: 1,
            stagger: 0.06,
            duration: 0.45,
            ease: "power3.out",
          },
          "-=0.15",
        )
        .to(
          footerRef.current,
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.35,
            ease: "power2.out",
          },
          "-=0.2",
        );

      timelineRef.current = tl;
    }, overlayRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!timelineRef.current) return;

    if (isOpen) {
      timelineRef.current.play();
    } else {
      timelineRef.current.reverse();
    }
  }, [isOpen]);

  const renderNavLink = (
    item,
    className = "transition-opacity hover:opacity-70",
  ) => {
    const isExternal = item.path.startsWith("http");

    if (isExternal) {
      return (
        <a
          href={item.path}
          onClick={onClose}
          className={className}
          target="_blank"
          rel="noreferrer"
        >
          {item.label || item.title}
        </a>
      );
    }

    return (
      <Link href={item.path} onClick={onClose} className={className}>
        {item.label || item.title}
      </Link>
    );
  };

  return (
    <div
      id="site-drawer"
      ref={overlayRef}
      aria-hidden={!isOpen}
      className="fixed inset-0 z-50 bg-[#003e52] text-[#ffffff]"
    >
      <div className="flex h-full flex-col px-8 py-6 lg:px-12 lg:py-8">
        <div className="mb-10 flex items-center justify-between">
          <button onClick={onClose} className="text-sm uppercase tracking-wide">
            Close
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="grid grid-cols-1 gap-x-12 gap-y-14 px-24 font-serif md:grid-cols-2 xl:grid-cols-5">
            {navItems.map((section) => (
              <div key={section.title} ref={addToSectionRefs}>
                <h2 className="mb-4 text-3xl leading-tight lg:text-3xl">
                  {renderNavLink(section)}
                </h2>

                {section.links.length > 0 && (
                  <ul className="space-y-2 text-md lg:text-md">
                    {section.links.map((link) => (
                      <li key={link.path}>{renderNavLink(link)}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>

        <div
          ref={footerRef}
          className="mt-10 flex flex-wrap gap-x-4 gap-y-2 border-t border-white/20 pt-6 text-sm uppercase tracking-wide"
        >
          <Link href="/policies" onClick={onClose}>
            Policies
          </Link>
          <Link href="/accessibility" onClick={onClose}>
            Accessibility
          </Link>
          <Link href="/press" onClick={onClose}>
            Press
          </Link>
          <Link href="/contact" onClick={onClose}>
            Contact Us
          </Link>
          <Link href="/careers" onClick={onClose}>
            Careers
          </Link>
        </div>
      </div>
    </div>
  );
}
