import { useEffect, useState } from "react";
import { Menu, X, Globe } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { lang, setLang } = useLanguage();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { label: lang === "fr" ? "Accueil" : "Home", href: "#hero" },
    { label: lang === "fr" ? "À propos" : "About", href: "#about" },
    { label: lang === "fr" ? "Compétences" : "Skills", href: "#skills" },
    { label: lang === "fr" ? "Projets" : "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ];

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    const id = href.replace("#", "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const LanguageSwitch = () => (
    <div
      className="inline-flex items-center rounded-[5px] border border-[#fff5df]/20 bg-[#0e0e0e]/70 px-1 py-0.5 text-xs font-semibold"
      role="group"
      aria-label="Language selector"
    >
      <Globe className="w-3.5 h-3.5 text-[#ff822e] mx-1.5 hidden sm:inline" />
      <button
        type="button"
        onClick={() => setLang("fr")}
        className={`px-2 py-1 rounded-[3px] transition-colors cursor-pointer ${
          lang === "fr"
            ? "bg-[#ff822e] text-[#100e0b]"
            : "text-[#fff5df]/75 hover:text-[#fff5df]"
        }`}
      >
        FR
      </button>
      <button
        type="button"
        onClick={() => setLang("en")}
        className={`px-2 py-1 rounded-[3px] transition-colors cursor-pointer ${
          lang === "en"
            ? "bg-[#ff822e] text-[#100e0b]"
            : "text-[#fff5df]/75 hover:text-[#fff5df]"
        }`}
      >
        EN
      </button>
    </div>
  );

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0e0e0e]/95 backdrop-blur-md border-b border-[#fff5df]/12"
          : "bg-gradient-to-b from-[#0e0e0e]/80 to-transparent"
      }`}
    >
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-2">
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("#hero");
          }}
          className="font-display text-lg sm:text-2xl tracking-tight text-[#fff5df] hover:text-[#ffc576] transition-colors min-w-0 truncate"
        >
          TIDJENE <span className="text-[#ff822e]">OUEDRAOGO</span>
        </a>

        {/* Desktop navigation */}
        <nav className="hidden md:flex items-center gap-7 text-[15px] font-semibold">
          {navItems.map((item) => (
            <button
              key={item.href}
              type="button"
              onClick={() => handleNavClick(item.href)}
              className="relative py-1 text-[#fff5df]/85 hover:text-[#fff5df] transition-colors cursor-pointer bg-transparent border-none after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-[#ff822e] hover:after:w-full after:transition-all after:duration-200"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <LanguageSwitch />
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 md:hidden shrink-0">
          <LanguageSwitch />
          <button
            type="button"
            className="text-[#fff5df] p-2 -mr-1 shrink-0"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation */}
      {isOpen && (
        <div className="md:hidden bg-[#0e0e0e]/98 backdrop-blur-md border-b border-[#fff5df]/15 px-6 py-4 space-y-2 text-sm font-semibold">
          {navItems.map((item) => (
            <button
              key={item.href}
              type="button"
              onClick={() => handleNavClick(item.href)}
              className="block w-full text-left py-2.5 text-[#fff5df]/85 hover:text-[#ff822e] transition-colors bg-transparent border-none"
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
};

export default Navbar;
