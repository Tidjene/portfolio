import { useState } from "react";
import { Terminal, Menu, X, Languages } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { lang, setLang } = useLanguage();

  const navItems = [
    { label: "~/about", href: "#about" },
    { label: lang === "fr" ? "~/parcours" : "~/journey", href: "#journey" },
    { label: "~/skills", href: "#skills" },
    { label: "~/projects", href: "#projects" },
    { label: "~/contact", href: "#contact" },
  ];

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    const id = href.replace("#", "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const LanguageSwitch = () => (
    <div
      className="inline-flex items-center rounded border border-primary/40 bg-background/80 p-0.5 font-mono text-xs"
      role="group"
      aria-label="Language selector"
    >
      <Languages className="w-3.5 h-3.5 text-primary mx-1.5 hidden sm:inline" />
      <button
        type="button"
        onClick={() => setLang("fr")}
        className={`px-2 py-1 rounded transition-colors cursor-pointer ${
          lang === "fr"
            ? "bg-primary text-primary-foreground font-bold"
            : "text-muted-foreground hover:text-primary"
        }`}
      >
        FR
      </button>
      <button
        type="button"
        onClick={() => setLang("en")}
        className={`px-2 py-1 rounded transition-colors cursor-pointer ${
          lang === "en"
            ? "bg-primary text-primary-foreground font-bold"
            : "text-muted-foreground hover:text-primary"
        }`}
      >
        EN
      </button>
    </div>
  );

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-primary/20">
      <div className="container mx-auto max-w-6xl px-4 h-16 flex items-center justify-between">
        <a
          href="#"
          className="flex items-center gap-2 font-mono text-sm font-bold text-primary hover:text-glow transition-all"
        >
          <Terminal className="w-5 h-5" />
          <span>tidjene@cyber:~</span>
        </a>

        {/* Desktop navigation */}
        <nav className="hidden md:flex items-center gap-6 font-mono text-sm">
          {navItems.map((item) => (
            <button
              key={item.href}
              type="button"
              onClick={() => handleNavClick(item.href)}
              className="text-muted-foreground hover:text-primary transition-colors cursor-pointer bg-transparent border-none"
            >
              {item.label}
            </button>
          ))}
          <LanguageSwitch />
        </nav>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 md:hidden">
          <LanguageSwitch />
          <button
            type="button"
            className="text-primary p-2"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation */}
      {isOpen && (
        <div className="md:hidden bg-background/95 backdrop-blur-md border-b border-primary/20 px-4 py-4 space-y-3 font-mono text-sm">
          {navItems.map((item) => (
            <button
              key={item.href}
              type="button"
              onClick={() => handleNavClick(item.href)}
              className="block w-full text-left py-2 text-muted-foreground hover:text-primary transition-colors bg-transparent border-none"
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
