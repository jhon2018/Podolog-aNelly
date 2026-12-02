import { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import ClinicGallerySection from './components/ClinicGallerySection';
import AppointmentSection from './components/AppointmentSection';
import LocationSection from './components/LocationSection';
import Footer from './components/Footer';
import FaqChatbot from './components/FaqChatbot';

export default function App() {
  const [preselectedService, setPreselectedService] = useState<string>('');
  const [isChatOpen, setIsChatOpen] = useState<boolean>(false);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />

      <main id="contenido-principal">
        <HeroSection />
        <ServicesSection onSelectServiceForBooking={setPreselectedService} />
        <ClinicGallerySection />
        <AppointmentSection preselectedService={preselectedService} />
        <LocationSection />
      </main>

      <Footer onOpenChatbot={() => setIsChatOpen(true)} />

      <FaqChatbot isOpen={isChatOpen} onToggle={setIsChatOpen} />
    </div>
  );
}
