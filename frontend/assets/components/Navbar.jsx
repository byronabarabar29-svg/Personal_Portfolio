import { useEffect, useState } from "react";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#home");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 16);

      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min((y / max) * 100, 100) : 0);

      const offset = 140;
      let current = "#home";
      for (const item of navItems) {
        const id = item.href.slice(1);
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= offset) {
          current = item.href;
        }
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const id = href.slice(1);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.pushState(null, "", href);
    }
    setOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div
        className={`transition-all duration-300 ${
          scrolled
            ? "border-b border-[#1f2a36] bg-[#0b1117]/94 shadow-[0_10px_32px_-18px_rgba(0,0,0,0.8)] backdrop-blur-md"
            : "border-b border-transparent bg-[linear-gradient(to_bottom,rgba(11,17,23,0.92),rgba(11,17,23,0.55),rgba(11,17,23,0))]"
        }`}
      >
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8">
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, "#home")}
            className="group inline-flex items-center gap-3 text-[var(--color-ink)]"
            aria-label="Go to top"
          >
            <span className="relative inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#a86424] bg-[var(--color-accent)] font-display text-sm font-extrabold text-[#11161c] transition-transform duration-200 group-hover:-translate-y-0.5">
              BA
              <span
                className="absolute -right-1 -bottom-1 h-2.5 w-2.5 border-r border-b border-[var(--color-accent)]"
                aria-hidden="true"
              />
            </span>
            <span className="hidden leading-none sm:block">
              <span className="block font-display text-[0.95rem] font-semibold uppercase tracking-[0.14em] text-[#f3f5f7]">
                Byron Abrabar
              </span>
              <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#7f8c9a]">
                IT Graduate / Web Developer
              </span>
            </span>
          </a>

          {/* Desktop nav */}
          <div className="hidden items-center gap-8 md:flex">
            <ul className="flex items-center gap-7">
              {navItems.map((item, index) => {
                const isActive = active === item.href;
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className={`group relative inline-flex items-center gap-2 py-1 text-[0.74rem] font-semibold uppercase tracking-[0.16em] transition-colors duration-200 ${
                        isActive ? "text-[#f3f5f7]" : "text-[#8f9aa8] hover:text-[#f3f5f7]"
                      }`}
                      aria-current={isActive ? "true" : undefined}
                    >
                      <span className={`font-display text-[10px] tracking-[0.08em] ${isActive ? "text-[var(--color-accent)]" : "text-[#5f6d7c] group-hover:text-[var(--color-accent)]"}`}>
                        0{index + 1}
                      </span>
                      <span>{item.label}</span>
                      <span
                        className={`absolute -bottom-2 left-0 h-[2px] bg-[var(--color-accent)] transition-all duration-200 ${
                          isActive ? "w-full" : "w-0 group-hover:w-full"
                        }`}
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                );
              })}
            </ul>

            <span className="h-5 w-px bg-[#2a3642]" aria-hidden="true" />

            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, "#contact")}
              className="inline-flex items-center gap-2.5 rounded-sm border border-[#3a4654] bg-[#121a23]/70 px-4 py-2.5 text-[0.72rem] font-bold uppercase tracking-[0.14em] text-[var(--color-ink)] transition-all duration-200 hover:border-[var(--color-accent)] hover:bg-[rgba(196,122,44,0.08)] hover:text-[var(--color-accent)]"
            >
              <span className="inline-block h-1.5 w-1.5 rounded-sm bg-[var(--color-accent)]" aria-hidden="true" />
              Let&apos;s talk
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#344252] bg-[#121a23]/60 text-[var(--color-ink)] transition-all duration-200 hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative h-4 w-5" aria-hidden="true">
              <span
                className={`absolute left-0 top-0 h-[1.5px] w-5 bg-current transition-all duration-200 ${
                  open ? "top-[7px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-[7px] h-[1.5px] w-5 bg-current transition-all duration-200 ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 top-[14px] h-[1.5px] w-5 bg-current transition-all duration-200 ${
                  open ? "top-[7px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </nav>

        {/* Scroll progress */}
        <div className="h-[2px] w-full bg-transparent" aria-hidden="true">
          <div
            className="h-full bg-[linear-gradient(90deg,var(--color-accent),#e0a15a)] transition-[width] duration-150"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-nav"
        className={`overflow-hidden border-b border-[#1f2a36] bg-[#0d141c]/98 backdrop-blur-md transition-all duration-300 md:hidden ${
          open ? "max-h-[32rem]" : "max-h-0 border-transparent"
        }`}
      >
        <div className="mx-auto max-w-6xl px-5 py-5">
          <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.24em] text-[#6f7c8a]">Navigation</p>
          <ul className="flex flex-col">
            {navItems.map((item, index) => {
              const isActive = active === item.href;
              return (
                <li key={item.href} className="border-b border-[#1a2430] last:border-b-0">
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`group flex items-center justify-between gap-4 py-3.5 text-[0.8rem] font-semibold uppercase tracking-[0.14em] transition-colors ${
                      isActive ? "text-[var(--color-accent)]" : "text-[#a3aebb] hover:text-[#f3f5f7]"
                    }`}
                  >
                    <span className="flex items-center gap-4">
                      <span className={`font-display text-[11px] ${isActive ? "text-[var(--color-accent)]" : "text-[#5f6d7c]"}`}>
                        0{index + 1}
                      </span>
                      {item.label}
                    </span>
                    <svg
                      viewBox="0 0 24 24"
                      className={`h-4 w-4 transition-transform duration-200 ${isActive ? "translate-x-0 text-[var(--color-accent)]" : "-translate-x-1 text-[#5f6d7c] group-hover:translate-x-0 group-hover:text-[var(--color-accent)]"}`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden="true"
                    >
                      <path d="M7 17 17 7M7 7h10v10" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="mt-5 grid gap-3">
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, "#contact")}
              className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[var(--color-accent)] px-4 py-3.5 text-[0.76rem] font-bold uppercase tracking-[0.14em] text-[#11161c] transition-colors hover:bg-[#d48835]"
            >
              Let&apos;s talk
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M5 12h14m-6-5 5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <p className="text-center text-[11px] tracking-wide text-[#6f7c8a]">
              Cagayan de Oro City, Philippines
            </p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
