import scenarioDirigeant from "@/assets/scenario-dirigeant.jpg";
import scenarioMulti from "@/assets/scenario-multi.jpg";
import scenarioPartenaire from "@/assets/scenario-partenaire.jpg";
import scenarioMission from "@/assets/scenario-mission.jpg";
import scenarioLastminute from "@/assets/scenario-lastminute.jpg";

const scenarios = [
  { title: "Déplacement de dirigeant", image: scenarioDirigeant },
  { title: "Voyage multi-collaborateurs", image: scenarioMulti },
  { title: "Venue d'un partenaire stratégique", image: scenarioPartenaire },
  { title: "Mission courte avec imprévus", image: scenarioMission },
  { title: "Coordination de dernière minute", image: scenarioLastminute },
];

const Scenarios = () => {
  return (
    <section id="scenarios" className="py-24 md:py-32 bg-card">
      <div className="container mx-auto px-6">
        <p className="text-gold text-sm tracking-[0.3em] uppercase text-center mb-4 font-body">Cas d'usage</p>
        <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-center text-foreground mb-16">
          Conçu pour les entreprises en mouvement
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {scenarios.map((s) => (
            <div key={s.title} className="group flex flex-col items-center">
              <div className="relative rounded-xl overflow-hidden h-72 lg:h-80 w-full">
                <img
                  src={s.image}
                  alt={s.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <h3 className="font-heading text-base lg:text-lg text-foreground text-center mt-4">{s.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Scenarios;
