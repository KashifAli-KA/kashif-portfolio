"use client";

import { useEffect, useId, useRef, useState } from "react";
import ThemeToggle from "./ThemeToggle";

const LINKS = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function NavMenu({ linkClass }: { linkClass: string }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  // While the menu is open: close it on Escape or on a tap outside it.
  useEffect(() => {
    if (!open) return;

    function onKey(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    }
    function onPointer(event: PointerEvent) {
      if (!box.current?.contains(event.target as Node)) setOpen(false);
    }

    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <>
      {/* Larger screens: the links sit in the bar */}
      <div className="hidden items-center gap-5 md:flex">
        {LINKS.map((link) => (
          <a key={link.href} href={link.href} className={`ulink ${linkClass}`}>
            {link.label}
          </a>
        ))}
        <ThemeToggle />
      </div>

      {/* Phones: one menu button in the top right corner */}
      <div ref={box} className="md:hidden">
        <button
          ref={button}
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={open ? "Close menu" : "Open menu"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-current/30"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden
          >
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>

        {open && (
          <div
            id={panelId}
            className="menu-panel absolute right-3 top-full z-50 w-60 rounded-2xl border border-line bg-surface p-2 text-base text-ink shadow-xl"
          >
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-3 hover:bg-line/60"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-1 flex items-center justify-between border-t border-line px-3 pb-1 pt-3">
              <span>Theme</span>
              <ThemeToggle />
            </div>
          </div>
        )}
      </div>
    </>
  );
}