import heroImage from "@/assets/hero-executive.jpg";

interface HeroProps {
  onBookingOpen: () => void;
  whatsappUrl: string;
}

const Hero = ({ onBookingOpen, whatsappUrl }: HeroProps) => {
  return (
    <section className="relative min-h-screen flex items-center">
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Dirigeant d'entreprise dans un salon d'aéroport premium"
          width={1024}
          height={1280}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/60" />
      </div>

      <div className="relative container mx-auto px-6 pt-20">
        <div className="max-w-2xl space-y-8 animate-fade-in-up">
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight text-foreground">
            Vos déplacements professionnels en Afrique,{" "}
            <span className="text-gold">gérés de bout en bout.</span>
          </h1>
          <p className="text-muted-foreground text-lg md:text-xl leading-relaxed max-w-xl">
            Volora accompagne dirigeants, assistants de direction et entreprises avec une conciergerie d'affaires premium : hébergements, transferts, coordination locale et assistance sur place.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-7 py-3.5 text-sm font-medium bg-gold text-primary-foreground rounded-lg hover:opacity-90 transition-opacity duration-300 tracking-wide"
            >
              Parler à un concierge
            </a>
            <button
              onClick={onBookingOpen}
              className="inline-flex items-center justify-center px-7 py-3.5 text-sm font-medium border border-border text-foreground rounded-lg hover:bg-secondary transition-colors duration-300 tracking-wide backdrop-blur-sm"
            >
              Organiser un déplacement
            </button>
          </div>
          <p className="text-muted-foreground text-sm tracking-wide border-l-2 border-gold/30 pl-4">
            Un interlocuteur unique. Une exécution fluide. Un réseau local de confiance.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
