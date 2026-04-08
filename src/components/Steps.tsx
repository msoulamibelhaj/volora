const steps = [
  {
    num: "01",
    title: "Un seul point de contact",
    desc: "Un interlocuteur dédié qui comprend vos besoins et coordonne l'ensemble.",
  },
  {
    num: "02",
    title: "Un réseau local de confiance",
    desc: "Des partenaires vérifiés dans chaque destination africaine.",
  },
  {
    num: "03",
    title: "Une approche mobile",
    desc: "Suivi en temps réel, ajustements de dernière minute, réactivité totale.",
  },
];

const Steps = () => {
  return (
    <section className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <p className="text-gold text-sm tracking-[0.3em] uppercase text-center mb-4 font-body">Comment ça marche</p>
        <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-center text-foreground mb-16">
          Une exécution en trois temps
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div key={step.num} className="text-center space-y-4">
              <span className="font-heading text-5xl text-gold/30 font-bold">{step.num}</span>
              <h3 className="font-heading text-xl text-foreground">{step.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-xs mx-auto">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Steps;
