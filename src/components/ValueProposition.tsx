import { UserCheck, MapPin, EyeOff, Zap, ShieldCheck } from "lucide-react";
import valuePropImage from "@/assets/value-prop.jpg";

const bullets = [
  { icon: UserCheck, label: "Support humain" },
  { icon: MapPin, label: "Coordination locale" },
  { icon: EyeOff, label: "Service discret" },
  { icon: Zap, label: "Réponse rapide" },
  { icon: ShieldCheck, label: "Accompagnement complet" },
];

const ValueProposition = () => {
  return (
    <section id="about" className="py-24 md:py-32 bg-card">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div className="space-y-8">
            <p className="text-gold text-sm tracking-[0.3em] uppercase font-body">Notre approche</p>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-foreground leading-tight">
              Plus qu'une réservation :{" "}
              <span className="text-gold">une exécution maîtrisée</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Chaque déplacement est unique. Nous coordonnons l'ensemble des prestations — hébergement, transport, logistique locale — pour que vos équipes se concentrent sur l'essentiel.
            </p>
            <div className="space-y-4">
              {bullets.map((b) => (
                <div key={b.label} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
                    <b.icon className="text-gold" size={20} strokeWidth={1.5} />
                  </div>
                  <span className="text-foreground text-sm tracking-wide">{b.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right */}
          <div className="rounded-2xl overflow-hidden shadow-2xl shadow-black/40">
            <img
              src={valuePropImage}
              alt="Intérieur d'hôtel de luxe en Afrique"
              loading="lazy"
              width={800}
              height={1000}
              className="w-full h-[500px] lg:h-[600px] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ValueProposition;
