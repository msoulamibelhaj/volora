interface FinalCTAProps {
  whatsappUrl: string;
}

const FinalCTA = ({ whatsappUrl }: FinalCTAProps) => {
  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-gold text-sm tracking-[0.3em] uppercase font-body">Prêt à partir ?</p>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-foreground leading-tight">
              Une coordination{" "}
              <span className="text-gold">pensée pour l'Afrique</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed max-w-lg">
              Les déplacements professionnels en Afrique deviennent vite complexes. Volora centralise hébergement, transferts, coordination locale et assistance cadre à travers un point de contact premium unique.
            </p>
          </div>

          <div className="bg-card border border-border rounded-2xl p-10 md:p-14 text-center space-y-8">
            <h3 className="font-heading text-2xl md:text-3xl text-gold leading-snug">
              Confiez-nous votre prochain déplacement
            </h3>
            <p className="text-muted-foreground text-sm">
              Décrivez votre besoin, nous nous occupons du reste.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-8 py-4 text-sm font-medium bg-gold text-primary-foreground rounded-lg hover:opacity-90 transition-opacity duration-300 tracking-wide"
            >
              Parler à un concierge
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
