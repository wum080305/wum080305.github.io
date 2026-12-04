"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { HeartCrack } from "lucide-react";
import { motion, useScroll, useSpring } from "motion/react";
import { ShimmerButton } from "./ui/shimmer-button";

const navItems = [
  { name: "Home", href: "#home" },
  { name: "Issue", href: "#issue" },
  { name: "Effects", href: "#effects" },
  { name: "Evidence", href: "#evidence" },
  { name: "Take Action", href: "#difference" },
];

export default function Navigation() {
  const [activeHref, setActiveHref] = useState<string | null>(null);
  const { scrollYProgress } = useScroll();

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    mass: 1,
  });

  useEffect(() => {
    function updateActiveSection() {
      const readingPosition = 72;

      const activeItem = navItems.find(({ href }) => {
        const section = document.getElementById(href.slice(1));
        if (!section) return false;
        const { top, bottom } = section.getBoundingClientRect();
        return top <= readingPosition && bottom > readingPosition;
      });
      setActiveHref(activeItem ? activeItem.href : null);
    }

    updateActiveSection();
    window.addEventListener("scrollend", updateActiveSection, {
      passive: true,
    });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scrollend", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);
  return (
    <div className="sticky top-0 left-0 w-full z-50 h-16 bg-[#161822] text-white flex items-center justify-between px-6">
      <Link href="#home" className="flex items-center gap-4 text-lg font-bold">
        <HeartCrack size={28} strokeWidth={1} className="text-[#D58D99]" />
        Beyond the Affair
      </Link>
      <div className="flex items-center gap-7 justify-evenly">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`relative text-lg font-medium ${activeHref === item.href ? "text-[#D58D99]" : "text-white"}`}
            aria-current={activeHref === item.href ? "location" : undefined}
            onClick={() => setActiveHref(item.href)}
          >
            {item.name}
            {activeHref === item.href && (
              <motion.div
                layoutId="active-underline"
                className="absolute -bottom-1 left-0 h-0.5 w-full bg-[#D58D99] rounded-full mt-1"
                transition={{ type: "spring", stiffness: 350, damping: 30 }}
              />
            )}
          </Link>
        ))}
      </div>

      <div className="flex items-center gap-4 justify-between">
        <ShimmerButton
          render={<a href="#difference" />}
          background="#161822"
          shimmerColor="#D58D99"
          className="px-5 py-1 text-lg "
        >
          Take Action
        </ShimmerButton>
      </div>
      <motion.div
        className="absolute bottom-0 left-0 h-0.75 w-full origin-left bg-[#D58D99]"
        style={{ scaleX }}
      />
    </div>
  );
}
