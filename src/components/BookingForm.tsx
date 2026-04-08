import { useState } from "react";
import { X, Send } from "lucide-react";

const serviceOptions = [
  "Voyages d'affaires",
  "Hébergements sélectionnés",
  "Transferts & mobilité",
  "Accueil VIP",
  "Assistance sur place",
  "Support dédié",
  "Coordination locale",
  "Événements & demandes spéciales",
];

interface BookingFormProps {
  open: boolean;
  onClose: () => void;
}

const BookingForm = ({ open, onClose }: BookingFormProps) => {
  const [destination, setDestination] = useState("");
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [details, setDetails] = useState("");

  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((s) => s !== service)
        : [...prev, service]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      `Demande de déplacement — ${destination}`
    );
    const body = encodeURIComponent(
      `Nom: ${name}\nEmail: ${email}\nDestination: ${destination}\n\nServices demandés:\n${selectedServices.map((s) => `• ${s}`).join("\n")}\n\nDétails supplémentaires:\n${details || "Aucun"}`
    );

    window.location.href = `mailto:m.soulamibelhaj@gmail.com?subject=${subject}&body=${body}`;
    onClose();
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-background/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-card border border-border rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto p-8 shadow-2xl shadow-black/60">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
        >
          <X size={20} />
        </button>

        <p className="text-gold text-sm tracking-[0.3em] uppercase font-body mb-2">
          Nouveau déplacement
        </p>
        <h2 className="font-heading text-2xl text-foreground mb-6">
          Organiser un déplacement
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Name */}
          <div>
            <label className="block text-sm text-muted-foreground mb-1.5">
              Votre nom
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Prénom et nom"
              className="w-full bg-secondary border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold/50 transition-colors"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm text-muted-foreground mb-1.5">
              Votre email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="email@exemple.com"
              className="w-full bg-secondary border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold/50 transition-colors"
            />
          </div>

          {/* Destination */}
          <div>
            <label className="block text-sm text-muted-foreground mb-1.5">
              Destination
            </label>
            <input
              type="text"
              required
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="Ex: Dakar, Abidjan, Casablanca..."
              className="w-full bg-secondary border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold/50 transition-colors"
            />
          </div>

          {/* Services */}
          <div>
            <label className="block text-sm text-muted-foreground mb-2">
              Services souhaités
            </label>
            <div className="grid grid-cols-2 gap-2">
              {serviceOptions.map((service) => (
                <button
                  type="button"
                  key={service}
                  onClick={() => toggleService(service)}
                  className={`text-left text-xs px-3 py-2.5 rounded-lg border transition-all duration-200 ${
                    selectedServices.includes(service)
                      ? "border-gold/50 bg-gold/10 text-foreground"
                      : "border-border bg-secondary text-muted-foreground hover:border-border/80"
                  }`}
                >
                  {service}
                </button>
              ))}
            </div>
          </div>

          {/* Details */}
          <div>
            <label className="block text-sm text-muted-foreground mb-1.5">
              Détails supplémentaires
            </label>
            <textarea
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              rows={3}
              placeholder="Dates, nombre de voyageurs, besoins spécifiques..."
              className="w-full bg-secondary border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold/50 transition-colors resize-none"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 bg-gold text-primary-foreground rounded-lg px-6 py-3.5 text-sm font-medium hover:opacity-90 transition-opacity tracking-wide"
          >
            <Send size={16} />
            Envoyer la demande
          </button>
        </form>
      </div>
    </div>
  );
};

export default BookingForm;
