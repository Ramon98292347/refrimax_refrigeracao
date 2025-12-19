import { Header } from '@/components/Header';
import { HeroSection } from '@/components/HeroSection';
import { ServicesSection } from '@/components/ServicesSection';
import { PricingSection } from '@/components/PricingSection';
import { DifferentialsSection } from '@/components/DifferentialsSection';
import { AboutSection } from '@/components/AboutSection';
import { TestimonialsSection } from '@/components/TestimonialsSection';
import { ServiceAreaSection } from '@/components/ServiceAreaSection';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';
import { WhatsAppButton } from '@/components/WhatsAppButton';

const Index = () => {
  return (
    <>
      {/* SEO Meta Tags */}
      <title>REFRIMAX - Instalação de Ar-Condicionado Split em Vila Velha/ES</title>
      <meta
        name="description"
        content="REFRIMAX - Instalação profissional de ar-condicionado split em Vila Velha/ES. Manutenção, limpeza e suporte técnico com garantia. Solicite seu orçamento pelo WhatsApp!"
      />

      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <HeroSection />
          <ServicesSection />
          <PricingSection />
          <DifferentialsSection />
          <AboutSection />
          <TestimonialsSection />
          <ServiceAreaSection />
          <ContactSection />
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </>
  );
};

export default Index;
