import { useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Entreprises", href: "#scenarios" },
  { label: "Destinations", href: "#destinations" },
  { label: "À propos", href: "#about" },
  { label: "Contact", href: "#contact" },
];

interface HeaderProps {
  onBookingOpen: () => void;
  whatsappUrl: string;
}

const Header = ({ onBookingOpen }: HeaderProps) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="container mx-auto flex items-center justify-between h-16 md:h-20 px-6">
        <a href="#" className="flex items-center gap-2">
          <span className="text-gold font-heading text-2xl font-bold tracking-wide">V</span>
          <span className="font-heading text-foreground text-lg tracking-[0.25em] uppercase">Volora</span>
        </a>

        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-body text-sm tracking-wide text-muted-foreground hover:text-foreground transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <button
            onClick={onBookingOpen}
            className="inline-flex items-center px-5 py-2.5 text-sm font-medium bg-gold text-primary-foreground rounded-lg hover:opacity-90 transition-opacity duration-300 tracking-wide"
          >
            Organiser un déplacement
          </button>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-foreground"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-background border-t border-border px-6 py-6 space-y-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block font-body text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={() => { setMobileOpen(false); onBookingOpen(); }}
            className="block w-full text-center px-5 py-2.5 text-sm font-medium bg-gold text-primary-foreground rounded-lg"
          >
            Organiser un déplacement
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;
