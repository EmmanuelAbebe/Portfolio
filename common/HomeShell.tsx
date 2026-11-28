"use client";

import { useEffect, useState, type ReactNode } from "react";
import Header from "@/common/Header";
import { SECTIONS, type SectionId } from "@/types";

// Client wrapper for the home page: tracks which section is in view so the
// header can highlight it. The sections themselves stay server-rendered.
export default function HomeShell({ children }: { children: ReactNode }) {
  const [active, setActive] = useState<SectionId>("about");

  useEffect(() => {
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter(
      Boolean
    ) as HTMLElement[];
    if (!els.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0))[0];

        if (!visible?.target?.id) return;
        const id = visible.target.id as SectionId;
        setActive(id);
        history.replaceState(null, "", `#${id}`);
      },
      {
        root: null,
        // A section is "active" while it crosses a thin band at mid-screen.
        // threshold 0 so tall sections still register (their ratio stays tiny).
        rootMargin: "-45% 0px -45% 0px",
        threshold: 0,
      }
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="min-h-svh">
      <Header active={active} />
      {children}
    </div>
  );
}
