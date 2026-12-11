"use client";

import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";

export function Navbar() {
  const [isLight, setIsLight] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("portfolio-theme");
    if (saved === "light") {
      document.documentElement.classList.add("light");
      setIsLight(true);
    }
  }, []);

  const toggleTheme = () => {
    const next = !isLight;
    setIsLight(next);
    if (next) {
      document.documentElement.classList.add("light");
      localStorage.setItem("portfolio-theme", "light");
    } else {
      document.documentElement.classList.remove("light");
      localStorage.setItem("portfolio-theme", "dark");
    }
  };

  const navLinks = [
    { label: "INDEX [03]", href: "#projects" },
    { label: "SKILLS", href: "#skills" },
    { label: "ASK AI", href: "#ask-ai" },
    { label: "CONTACT", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-[var(--bg-primary)]/95 backdrop-blur-sm">
      <div className="px-3 sm:px-6 lg:px-8 pt-2 sm:pt-3">
        <div className="relative border border-[var(--grid-line)]">
          <span className="swiss-cross -top-[6px] -left-[6px]" />
          <span className="swiss-cross -top-[6px] -right-[6px]" />
          <span className="swiss-cross -bottom-[6px] -left-[6px]" />
          <span className="swiss-cross -bottom-[6px] -right-[6px]" />

          <div className="flex items-stretch justify-between min-h-[50px] font-mono-tech text-[11px] sm:text-xs tracking-[0.13em] uppercase">
            {/* Left cell: Brand */}
            <div className="px-4 sm:px-5 py-3 flex items-center shrink-0 xl:border-r border-[var(--grid-line)]">
              <a
                href="#"
                className="text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors font-medium whitespace-nowrap"
              >
                MAYANK / DS &amp; AI
              </a>
            </div>

            {/* Center cell: Coordinates */}
            <div className="hidden xl:flex flex-1 min-w-[160px] px-4 py-3 items-center justify-center border-r border-[var(--grid-line)] text-[var(--text-secondary)] whitespace-nowrap">
              DELHI 28.6°N
            </div>

            {/* Right cell: Links + Highlighted Resume + Theme Toggle */}
            <div className="px-4 sm:px-5 py-2.5 flex items-center justify-end gap-4 lg:gap-5 shrink-0">
              <nav className="hidden md:flex items-center gap-4 lg:gap-5">
                {navLinks.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors whitespace-nowrap"
                  >
                    {item.label}
                  </a>
                ))}
                <a
                  href="/resume/Mayank_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1 border border-[var(--accent)] text-[var(--accent)] hover:bg-[var(--accent)] hover:text-[#090909] font-semibold transition-colors whitespace-nowrap"
                >
                  RESUME ↗
                </a>
              </nav>

              <button
                onClick={toggleTheme}
                aria-label="Toggle light and dark theme"
                className="p-1.5 border border-[var(--grid-line)] text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-colors cursor-pointer shrink-0"
              >
                {isLight ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
              </button>

              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle navigation menu"
                className="md:hidden p-1.5 border border-[var(--grid-line)] text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors cursor-pointer shrink-0"
              >
                {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Mobile dropdown menu */}
          {mobileOpen && (
            <div className="md:hidden border-t border-[var(--grid-line)] bg-[var(--bg-primary)] px-4 py-4 flex flex-col gap-3 font-mono-tech text-xs tracking-[0.14em] uppercase">
              <div className="text-[10px] text-[var(--text-muted)] pb-2 border-b border-[var(--grid-line-subtle)]">
                DELHI 28.6°N // STATUS: LIVE
              </div>
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-1.5 text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="/resume/Mayank_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-1 px-3 py-2 border border-[var(--accent)] text-[var(--accent)] text-center font-semibold hover:bg-[var(--accent)] hover:text-[#090909] transition-colors"
              >
                RESUME ↗
              </a>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;