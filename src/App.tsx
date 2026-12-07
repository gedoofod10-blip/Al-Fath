import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import WhyUs from "./components/WhyUs";
import Booking from "./components/Booking";
import Reviews from "./components/Reviews";
import Footer from "./components/Footer";
import FloatingActions from "./components/FloatingActions";

export default function App() {
  const [selectedService, setSelectedService] = useState("");

  const handleSelectService = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    const bookingEl = document.getElementById("booking");
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="font-cairo min-h-screen overflow-x-hidden bg-[#0B1120]">
      <Navbar />
      <main>
        <Hero />
        <Services onSelectService={handleSelectService} />
        <WhyUs />
        <Booking selectedService={selectedService} />
        <Reviews />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
