"use client";

import Link from "next/link";

export default function BasicBtn({ bg = "main", title, link }) {
  const base =
    "mt-2 w-fit cursor-pointer px-[40px] py-[10px] uppercase font-thin transition-colors duration-300";

  const variantClasses =
    bg === "ghost"
      ? "bg-white text-[main] hover:bg-[main] hover:text-[secondary] hover:border hover:border-[secondary]"
      : "bg-[nain] text-[secondary] hover:bg-[secondary] hover:text-[main]";

  return (
    <div className={`${base} ${variantClasses}`}>
      <Link href={link}>{title}</Link>
    </div>
  );
}
