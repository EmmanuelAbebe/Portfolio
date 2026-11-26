"use client";

import clsx from "clsx";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { IconType } from "react-icons";
import { BsPersonWorkspace } from "react-icons/bs";
import { FaCode, FaRegFileAlt } from "react-icons/fa";
import { LuMessageSquare } from "react-icons/lu";

import { profile } from "@/lib/content/profile";
import type { SectionId } from "@/types";

type NavId = SectionId | "resume";

type NavItem = {
  id: NavId;
  label: string;
  Icon: IconType;
  /** Where the link goes when not on the home page. */
  href: string;
  /** Home-page sections smooth-scroll when on "/"; pages always navigate. */
  section: boolean;
};

const NAV: NavItem[] = [
  { id: "about", label: "About", Icon: BsPersonWorkspace, href: "/#about", section: true },
  { id: "projects", label: "Projects", Icon: FaCode, href: "/projects", section: true },
  { id: "resume", label: "Resume", Icon: FaRegFileAlt, href: "/resume", section: false },
  { id: "contacts", label: "Contacts", Icon: LuMessageSquare, href: "/#contacts", section: true },
];

type Props = {
  /** The section in view; the home page passes this from its scroll-spy. */
  active?: SectionId;
};

export default function Header({ active }: Props) {
  // null outside a normal route render (e.g. the root error boundary).
  const pathname = usePathname() ?? "";
  const onHome = pathname === "/";
  const current: NavId | undefined = onHome
    ? active
    : pathname.startsWith("/projects")
      ? "projects"
      : pathname.startsWith("/resume")
        ? "resume"
        : undefined;
  // Full-size name only at the top of the home page.
  const compact = !onHome || active !== "about";
  const NameTag = onHome ? "h1" : "p";

  return (
    <header className="sticky top-0 z-50 bg-white pt-4 md:pt-8">
      <div className="container">
        <div className="border-b pb-3">
          <div className="flex items-end justify-between">
            <div
              className={clsx(
                "flex items-baseline gap-2 transition-all duration-300 delay-100",
                compact ? "flex-row" : "flex-col"
              )}
            >
              {/* The name is the page's <h1> only on the home page; elsewhere
                  the page title is, and the name links home. */}
              <NameTag
                className={clsx(
                  "font-mono uppercase transition-all duration-300 delay-100",
                  compact
                    ? "text-[14px] font-semibold"
                    : "text-2xl md:text-4xl font-bold"
                )}
              >
                <Link href="/" className="hover:text-indigo-600">
                  {profile.name.split(" ").join("·")}
                </Link>
              </NameTag>
              <span
                aria-hidden
                className={clsx(
                  "transition-all duration-300 delay-100",
                  !compact && "hidden"
                )}
              >
                &mdash;
              </span>
              <p className="font-mono text-xs lg:text-sm transition-all duration-300 delay-100">
                {[profile.headline, ...profile.headlineTags].join("·")}
              </p>
            </div>
          </div>

          <nav
            aria-label="Main"
            className="font-mono text-sm flex items-center gap-3 mt-3 md:mt-5"
          >
            {NAV.map(({ id, label, Icon, href, section }, i) => (
              <span key={id} className="flex items-center gap-0.5">
                <Link
                  href={onHome && section ? `#${id}` : href}
                  aria-current={current === id ? "page" : undefined}
                  className={clsx(
                    "flex items-center gap-1 hover:underline",
                    current === id && "underline font-semibold text-indigo-600/90"
                  )}
                  onClick={(e) => {
                    if (!onHome || !section) return;
                    // Smooth-scroll within the home page.
                    e.preventDefault();
                    document
                      .getElementById(id)
                      ?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                >
                  <Icon size={14} />
                  {label}
                </Link>
                {i !== NAV.length - 1 && <span className="opacity-50">/</span>}
              </span>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
