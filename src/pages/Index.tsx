import { useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import ValueProposition from "@/components/ValueProposition";
import Steps from "@/components/Steps";
import Scenarios from "@/components/Scenarios";
import Destinations from "@/components/Destinations";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import BookingForm from "@/components/BookingForm";

const WHATSAPP_URL = "https://wa.me/33761279285?text=Bonjour%2C%20je%20souhaite%20organiser%20un%20d%C3%A9placement%20professionnel%20en%20Afrique.";

const Index = () => {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Header onBookingOpen={() => setBookingOpen(true)} whatsappUrl={WHATSAPP_URL} />
      <Hero onBookingOpen={() => setBookingOpen(true)} whatsappUrl={WHATSAPP_URL} />
      <Services whatsappUrl={WHATSAPP_URL} />
      <ValueProposition />
      <Steps />
      <Scenarios />
      <Destinations />
      <FinalCTA whatsappUrl={WHATSAPP_URL} />
      <Footer />
      <BookingForm open={bookingOpen} onClose={() => setBookingOpen(false)} />
    </div>
  );
};

export default Index;
