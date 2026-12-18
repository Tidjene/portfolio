import { useState } from "react";
import { Terminal, Menu, X, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: "~/about", href: "#about" },
    { label: "~/skills", href: "#skills" },
    { label: "~/projects", href: "#projects" },
    { label: "~/contact", href: "#contact" },
  ];

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    const id = href.replace("#", "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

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
          <Button
            size="sm"
            variant="outline"
            className="border-primary/50 text-primary hover:bg-primary/10 font-mono"
            asChild
          >
            <a
              href={`${import.meta.env.BASE_URL}CV_Cybersécurité.pdf`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FileText className="w-4 h-4 mr-2" />
              CV
            </a>
          </Button>
        </nav>

        {/* Mobile menu toggle */}
        <button
          type="button"
          className="md:hidden text-primary p-2"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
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
          <Button
            size="sm"
            variant="outline"
            className="w-full border-primary/50 text-primary hover:bg-primary/10 font-mono"
            asChild
          >
            <a
              href={`${import.meta.env.BASE_URL}CV_Cybersécurité.pdf`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FileText className="w-4 h-4 mr-2" />
              Télécharger CV
            </a>
          </Button>
        </div>
      )}
    </header>
  );
};

export default Navbar;
