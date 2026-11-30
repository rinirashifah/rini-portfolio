import { useEffect, useState } from 'react';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggle: () => void;
}

const NAV_ITEMS = [
  { label: 'Beranda', href: '#home' },
  { label: 'Pengalaman', href: '#experience' },
  { label: 'Proyek', href: '#projects' },
  { label: 'Keahlian', href: '#skills' },
  { label: 'Sertifikat', href: '#certs' },
  { label: 'Kontak', href: '#contact' },
];

export default function Navbar({ theme, onToggle }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('#home');
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState(false);

  const isCompact = scrolled && !hovered && !open;

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        setHovered(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.href.slice(1));
    const onScroll = () => {
      const isScrolled = window.scrollY > 40;
      setScrolled(isScrolled);
      if (!isScrolled) setHovered(false);

      const scrollY = window.scrollY + 140;
      let current = '#home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top + window.scrollY <= scrollY) {
          current = `#${id}`;
        }
      }
      setActiveHref(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const blurStyle = scrolled ? 'blur(24px) saturate(160%)' : 'blur(14px) saturate(130%)';

  return (
    <>
      <header
        className={`pointer-events-none fixed inset-x-0 top-0 z-50 flex flex-col items-center px-3 transition-all duration-300 ease-out sm:px-6 ${
          scrolled
            ? 'pt-[calc(8px+env(safe-area-inset-top))] sm:pt-3'
            : 'pt-[calc(10px+env(safe-area-inset-top))] sm:pt-4'
        }`}
      >
        <nav
          aria-label="Navigasi utama"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocus={() => setHovered(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
              setHovered(false);
            }
          }}
          className={`pointer-events-auto flex w-full items-center overflow-hidden rounded-full border transition-all duration-300 ease-out ${
            isCompact
              ? 'max-w-[46px] justify-center gap-0 border-white/40 p-1.5 dark:border-[#e91e8c]/50'
              : 'max-w-[1120px] justify-between gap-2 border-white/30 px-3.5 py-2 dark:border-[#e91e8c]/35 sm:px-5 sm:py-2'
          }`}
          style={{
            background:
              theme === 'dark'
                ? scrolled
                  ? 'rgba(18, 0, 15, 0.78)'
                  : 'rgba(18, 0, 15, 0.68)'
                : scrolled
                  ? 'rgba(233, 30, 140, 0.78)'
                  : 'rgba(233, 30, 140, 0.72)',
            boxShadow:
              theme === 'dark'
                ? scrolled
                  ? '0 14px 40px rgba(0, 0, 0, 0.65)'
                  : '0 8px 28px rgba(0, 0, 0, 0.45)'
                : scrolled
                  ? '0 14px 38px rgba(233, 30, 140, 0.36)'
                  : '0 8px 26px rgba(233, 30, 140, 0.24)',
            backdropFilter: blurStyle,
            WebkitBackdropFilter: blurStyle,
          }}
        >
          {/* Brand Logo (Only icon: RR) */}
          <a
            href="#home"
            aria-label="Rini Rashifah — Beranda"
            title="Rini Rashifah"
            onClick={(e) => {
              if (isCompact) {
                e.preventDefault();
                setHovered(true);
              }
            }}
            className="flex flex-shrink-0 items-center font-display text-[15px] font-black italic tracking-tight text-white transition-all duration-300 hover:opacity-90 sm:text-[18px]"
          >
            <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-[#ffd700] text-xs font-black not-italic text-[#880e4f] shadow-sm transition-transform duration-300">
              RR
            </span>
            <span
              className={`inline-block overflow-hidden whitespace-nowrap transition-all duration-300 ease-out ${
                isCompact ? 'ml-0 max-w-0 opacity-0' : 'ml-2 max-w-[160px] opacity-100'
              }`}
            >
              Rini Rashifah
            </span>
          </a>

          {/* Desktop Navigation Pill Group (Text only) */}
          <div
            className={`hidden items-center overflow-hidden rounded-full transition-all duration-300 ease-out lg:flex ${
              isCompact
                ? 'pointer-events-none max-w-0 gap-0 border-0 bg-transparent p-0 opacity-0'
                : 'max-w-[700px] gap-1 border border-white/15 bg-white/10 p-1 opacity-100'
            }`}
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  tabIndex={isCompact ? -1 : 0}
                  onClick={() => setActiveHref(item.href)}
                  className={`whitespace-nowrap rounded-full px-3 py-1.5 text-[12.5px] font-bold transition-all duration-300 xl:px-4 ${
                    isActive
                      ? 'bg-white text-[#c2185b] shadow-sm dark:bg-[#ffd700] dark:text-[#880e4f]'
                      : 'text-white/90 hover:bg-white/20 hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>

          {/* Right Controls */}
          <div
            className={`flex items-center overflow-hidden transition-all duration-300 ease-out ${
              isCompact ? 'pointer-events-none max-w-0 gap-0 opacity-0' : 'max-w-[200px] flex-shrink-0 gap-2 opacity-100'
            }`}
          >
            {/* Dark / Light Mode Toggle Button */}
            <button
              type="button"
              onClick={onToggle}
              tabIndex={isCompact ? -1 : 0}
              aria-label="Ubah tema"
              className="flex h-8 items-center justify-center whitespace-nowrap rounded-full bg-[#ffd700] px-3 text-[11px] font-black text-[#880e4f] shadow-md transition-transform hover:scale-105 active:scale-95 sm:h-9 sm:px-3.5 sm:text-xs"
              style={{ boxShadow: '0 3px 12px rgba(255,215,0,.4)' }}
            >
              {theme === 'dark' ? 'Terang' : 'Gelap'}
            </button>

            {/* Hamburger Toggle Button */}
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              tabIndex={isCompact ? -1 : 0}
              aria-label={open ? 'Tutup menu' : 'Buka menu'}
              aria-expanded={open}
              className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-white/15 text-base leading-none text-white backdrop-blur-sm transition-all hover:bg-white/25 active:scale-95 sm:h-9 sm:w-9 lg:hidden"
            >
              {open ? '✕' : '☰'}
            </button>
          </div>
        </nav>

        {/* Mobile Floating Dropdown Menu */}
        <div
          className={`pointer-events-auto w-full max-w-[1120px] overflow-hidden rounded-[24px] transition-all duration-300 ease-in-out lg:hidden ${
            open
              ? 'mt-2.5 max-h-[460px] border border-white/25 opacity-100 shadow-[0_16px_40px_rgba(0,0,0,0.25)]'
              : 'mt-0 max-h-0 border-0 opacity-0'
          }`}
          style={{
            background: theme === 'dark' ? 'rgba(19, 0, 16, 0.88)' : 'rgba(194, 24, 91, 0.88)',
            backdropFilter: 'blur(22px) saturate(150%)',
            WebkitBackdropFilter: 'blur(22px) saturate(150%)',
          }}
        >
          <div className="flex flex-col px-4 py-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => {
                    setActiveHref(item.href);
                    setOpen(false);
                  }}
                  className={`border-b border-white/10 py-3 text-[14.5px] font-bold transition-colors last:border-b-0 ${
                    isActive ? 'text-[#ffd700]' : 'text-white/95 hover:text-[#ffd700]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </div>
      </header>

      {/* Backdrop overlay for mobile menu */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden"
        />
      )}
    </>
  );
}
