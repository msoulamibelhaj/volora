import destCasablanca from "@/assets/dest-casablanca.jpg";
import destAbidjan from "@/assets/dest-abidjan.jpg";
import destDakar from "@/assets/dest-dakar.jpg";
import destLagos from "@/assets/dest-lagos.jpg";
import destNairobi from "@/assets/dest-nairobi.jpg";
import destMarrakech from "@/assets/dest-marrakech.jpg";

const destinations = [
  { city: "Casablanca", country: "Maroc", image: destCasablanca },
  { city: "Abidjan", country: "Côte d'Ivoire", image: destAbidjan },
  { city: "Dakar", country: "Sénégal", image: destDakar },
  { city: "Lagos", country: "Nigeria", image: destLagos },
  { city: "Nairobi", country: "Kenya", image: destNairobi },
  { city: "Marrakech", country: "Maroc", image: destMarrakech },
];

const Destinations = () => {
  return (
    <section id="destinations" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        <p className="text-gold text-sm tracking-[0.3em] uppercase text-center mb-4 font-body">
          Destinations
        </p>
        <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-center text-foreground mb-6">
          L'Afrique, notre terrain d'excellence
        </h2>
        <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-16 font-body">
          Nous couvrons les principales capitales économiques du continent avec un réseau de partenaires locaux triés sur le volet.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.map((d) => (
            <div
              key={d.city}
              className="group relative rounded-xl overflow-hidden h-80 cursor-pointer border border-gold/10 hover:border-gold/30 transition-colors duration-500"
            >
              <img
                src={d.image}
                alt={`${d.city}, ${d.country}`}
                loading="lazy"
                width={640}
                height={800}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="font-heading text-xl text-foreground">{d.city}</h3>
                <p className="text-gold/80 text-sm font-body">{d.country}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Destinations;
