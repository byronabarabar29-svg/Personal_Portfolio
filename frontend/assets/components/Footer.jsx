const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

const Footer = () => {
  const handleNavClick = (e, href) => {
    e.preventDefault();
    const id = href.slice(1);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.pushState(null, "", href);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-[var(--color-line)] bg-[#0a1016]">
      <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-16">
        <div className="grid gap-12 md:grid-cols-[minmax(0,1fr)_auto] md:items-start md:gap-10">
          <div className="max-w-md">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-sm bg-[var(--color-accent)] font-display text-sm font-bold text-[#11161c]">
                B
              </span>
              <div>
                <p className="font-display text-lg font-semibold tracking-tight text-[var(--color-ink)]">
                  Byron James Abrabar
                </p>
                <p className="text-sm text-[#93a1b0]">IT Graduate | Junior Web Developer</p>
              </div>
            </div>
            <p className="mt-5 text-[0.98rem] leading-7 text-[var(--color-muted)]">
              Building, learning, and solving one problem at a time.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://github.com/your-username"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#344252] bg-[#121a23] text-[#b7c3cf] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                  <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.1.68-.22.68-.48v-1.7c-2.78.61-3.37-1.18-3.37-1.18-.46-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.35 1.08 2.92.83.09-.65.35-1.09.64-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.28.1-2.66 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0 1 12 6.8c.85 0 1.7.11 2.5.33 1.9-1.29 2.74-1.02 2.74-1.02.55 1.38.2 2.41.1 2.66.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.86v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/your-profile"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#344252] bg-[#121a23] text-[#b7c3cf] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                  <path d="M6.94 8.5A1.56 1.56 0 1 0 6.94 5.38a1.56 1.56 0 0 0 0 3.12ZM5.6 9.75h2.68V19H5.6V9.75Zm4.35 0h2.57v1.26h.04c.36-.68 1.24-1.4 2.55-1.4 2.73 0 3.23 1.8 3.23 4.13V19h-2.68v-4.66c0-1.11-.02-2.54-1.55-2.54-1.56 0-1.8 1.21-1.8 2.46V19H9.95V9.75Z" />
                </svg>
              </a>
              <a
                href="mailto:your.email@example.com"
                aria-label="Send email"
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#344252] bg-[#121a23] text-[#b7c3cf] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M4 6h16v12H4z" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="m4 7 8 7 8-7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </div>

          <div className="md:text-left">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#93a1b0]">Navigation</p>
            <ul className="mt-5 grid grid-cols-2 gap-x-10 gap-y-3 sm:grid-cols-3 md:grid-cols-2">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="text-[0.95rem] text-[#9aa6b5] transition-colors hover:text-[var(--color-accent)]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-5 border-t border-[var(--color-line)] pt-6 sm:flex-row sm:items-center">
          <p className="text-sm text-[#93a1b0]">
            &copy; 2026 Byron James Abrabar. All rights reserved.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2 rounded-sm px-1 py-1 text-sm font-medium text-[#9aa6b5] transition-colors hover:text-[var(--color-accent)]"
            aria-label="Back to top"
          >
            Back to top
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#344252] bg-[#121a23] text-[#b7c3cf] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:border-[var(--color-accent)] group-hover:text-[var(--color-accent)]">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M12 19V5m-6 6 6-6 6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;





