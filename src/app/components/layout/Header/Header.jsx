"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import BasicBtn from "../Ui/BasicBtn";
import Logo from "../../../../../public/images/logos/gerystone-logo.png";

export default function Header({ isOpen, onOpen }) {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  const detailPrefixes = [
    "/explore/",
    "/rentals/",
    "/packages/",
    "/rooms/",
    "/Experience/",
    "/experience/",
    "/book-now/",
  ];

  const basePaths = [
    "/explore",
    "/rentals",
    "/packages",
    "/rooms",
    "/Experience",
    "/experience",
    "/book-now",
  ];

  const isDetailPage =
    detailPrefixes.some((prefix) => pathname.startsWith(prefix)) &&
    !basePaths.includes(pathname);

  const showSolidBackground = scrolled || isDetailPage || isOpen;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 z-40 grid w-full grid-cols-3 items-center px-4 py-3 md:px-6 md:py-4 transition-colors duration-300 ${
        showSolidBackground
          ? "border-b border-white/10 bg-[#003e52]"
          : "bg-transparent"
      }`}
    >
      <button
        onClick={onOpen}
        aria-expanded={isOpen}
        aria-controls="site-drawer"
        className="justify-self-start uppercase tracking-wide text-white text-xs lg:text-sm"
      >
        Menu
      </button>

      <div className="justify-self-center">
        <Link href="/" className="block">
          <Image
            src={Logo}
            alt="The Greystone white logo"
            className="block w-20 md:w-36 h-auto"
            priority
          />
        </Link>
      </div>

      <div className="justify-self-end">
        <div className="md:hidden">
          <BasicBtn
            bg={showSolidBackground ? "white" : "blue"}
            title="Book"
            link="https://s006006.officialbookings.com/?activeBookingEngine=KBE&propertyCode=S006006&skd-checkin=2026-03-17&skd-checkout=2026-03-18&skd-property-code=S006006"
          />
        </div>

        <div className="hidden md:block">
          <BasicBtn
            bg={showSolidBackground ? "white" : "blue"}
            title="Reserve Now"
            link="https://s006006.officialbookings.com/?activeBookingEngine=KBE&propertyCode=S006006&skd-checkin=2026-03-17&skd-checkout=2026-03-18&skd-property-code=S006006"
          />
        </div>
      </div>
    </header>
  );
}
