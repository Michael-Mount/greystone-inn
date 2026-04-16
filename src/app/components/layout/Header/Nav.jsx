"use client";

import { useEffect, useState } from "react";
import Header from "./Header";
import NavDrawer from "./NavDrawer";

export default function Nav() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <>
      <Header isOpen={isOpen} onOpen={() => setIsOpen(true)} />
      <NavDrawer isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
}
