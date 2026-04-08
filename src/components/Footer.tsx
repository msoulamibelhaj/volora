const footerLinks = [
  { label: "Services", href: "#services" },
  { label: "Entreprises", href: "#scenarios" },
  { label: "À propos", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border py-16">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-gold font-heading text-2xl font-bold">V</span>
              <span className="font-heading text-foreground text-lg tracking-[0.25em] uppercase">Volora</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
              Conciergerie d'affaires premium pour les déplacements professionnels en Afrique.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-heading text-foreground text-lg mb-4">Navigation</h4>
            <div className="space-y-3">
              {footerLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block text-muted-foreground text-sm hover:text-foreground transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-foreground text-lg mb-4">Contact</h4>
            <div className="space-y-3 text-muted-foreground text-sm">
              <p>contact@volora.co</p>
              <p>+225 07 00 00 00 00</p>
              <p>Abidjan · Dakar · Casablanca</p>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 text-center">
          <p className="text-muted-foreground text-xs tracking-wide">
            © 2026 Volora. Tous droits réservés. Conciergerie d'affaires premium.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
