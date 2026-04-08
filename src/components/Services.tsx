import {
  Briefcase, Building2, Car, Crown, Headphones, MapPin, MessageCircle, CalendarCheck,
} from "lucide-react";

const services = [
  { icon: Briefcase, title: "Voyages d'affaires", desc: "Organisation complète de vos déplacements professionnels à travers l'Afrique." },
  { icon: Building2, title: "Hébergements sélectionnés", desc: "Hôtels et résidences triés sur le volet selon vos standards." },
  { icon: Car, title: "Transferts & mobilité", desc: "Véhicules avec chauffeur, transferts aéroport, mobilité locale sécurisée." },
  { icon: Crown, title: "Accueil VIP", desc: "Accueil personnalisé à l'aéroport et accompagnement dédié." },
  { icon: MapPin, title: "Assistance sur place", desc: "Un référent local disponible pour tout imprévu ou besoin." },
  { icon: Headphones, title: "Support dédié", desc: "Joignable à tout moment, avant et pendant votre déplacement." },
  { icon: MessageCircle, title: "Coordination locale", desc: "Gestion des prestataires, réservations et logistique sur le terrain." },
  { icon: CalendarCheck, title: "Événements & demandes spéciales", desc: "Séminaires, dîners d'affaires, demandes hors cadre." },
];

interface ServicesProps {
  whatsappUrl: string;
}

const Services = ({ whatsappUrl }: ServicesProps) => {
  return (
    <section id="services" className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <p className="text-gold text-sm tracking-[0.3em] uppercase text-center mb-4 font-body">Services</p>
        <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-center text-foreground mb-16">
          Ce que nous prenons en charge
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service) => (
            <div
              key={service.title}
              className="group bg-card border border-border rounded-xl p-6 hover:border-gold/30 transition-all duration-500 hover:-translate-y-1"
            >
              <service.icon className="text-gold mb-4" size={28} strokeWidth={1.5} />
              <h3 className="font-heading text-lg text-foreground mb-2">{service.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{service.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-14">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-7 py-3.5 text-sm font-medium bg-gold text-primary-foreground rounded-lg hover:opacity-90 transition-opacity duration-300 tracking-wide"
          >
            Parler à un concierge
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
