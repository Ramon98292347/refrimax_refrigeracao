import { Check, Phone, MessageCircle, MapPin, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import acHeroImage from '@/assets/ac-split-hero.png';
const benefits = [
  'Técnicos qualificados',
  'Atendimento rápido',
  'Preço justo',
  'Garantia no serviço',
];

const whatsappNumber = '5527999999912';
const whatsappMessage = encodeURIComponent('Olá! Gostaria de solicitar um orçamento para ar-condicionado.');

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen gradient-hero overflow-hidden flex items-center"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-secondary rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary-foreground rounded-full blur-3xl" />
      </div>

      {/* Snowflake/Cold Pattern */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-primary-foreground/20 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      <div className="container-custom relative z-10 pt-28 md:pt-32 pb-20 md:pb-24">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Content */}
          <div className="text-primary-foreground text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 rounded-full px-4 py-2 mb-6 animate-fade-up">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-medium">Atendimento em Vila Velha e região</span>
            </div>

            {/* Title */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6 animate-fade-up animate-delay-100">
              Tudo para{' '}
              <span className="text-secondary block sm:inline">Ar-Condicionado</span>{' '}
              <span className="block">Split</span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg md:text-xl text-primary-foreground/90 mb-8 max-w-lg mx-auto lg:mx-0 animate-fade-up animate-delay-200">
              Instalação profissional com segurança, qualidade e garantia para sua casa ou empresa.
            </p>

            {/* Benefits */}
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8 animate-fade-up animate-delay-300 max-w-md mx-auto lg:mx-0">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-center gap-2 justify-center lg:justify-start">
                  <div className="w-5 h-5 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-secondary-foreground" />
                  </div>
                  <span className="text-sm md:text-base">{benefit}</span>
                </li>
              ))}
            </ul>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-up animate-delay-400 justify-center lg:justify-start">
              <Button
                asChild
                size="lg"
                className="bg-whatsapp hover:bg-whatsapp-hover text-primary-foreground font-bold rounded-full px-6 sm:px-8 shadow-xl hover:shadow-2xl transition-all text-sm sm:text-base"
              >
                <a
                  href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-5 h-5" />
                  Solicitar Orçamento
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="bg-primary-foreground/10 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/20 font-semibold rounded-full px-6 sm:px-8 transition-all text-sm sm:text-base"
              >
                <a
                  href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2"
                >
                  <Phone className="w-5 h-5" />
                  Falar no WhatsApp
                </a>
              </Button>
            </div>

            {/* Location Badge */}
            <div className="flex items-center justify-center lg:justify-start gap-2 mt-8 text-primary-foreground/80 animate-fade-up animate-delay-500">
              <MapPin className="w-4 h-4" />
              <span className="text-sm">Vila Velha/ES e região metropolitana</span>
            </div>
          </div>

          {/* Image/Visual */}
          <div className="relative block mt-10 sm:mt-12 lg:mt-0 animate-fade-up animate-delay-300">
            <div className="relative">
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-secondary/30 blur-3xl rounded-full" />
              
              {/* AC Unit Image */}
              <div className="relative">
                <img 
                  src={acHeroImage} 
                  alt="Ar-condicionado Split moderno" 
                  className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg mx-auto rounded-2xl shadow-2xl object-contain"
                />
                
                {/* Floating Elements */}
                <div className="absolute -top-4 -right-4 bg-whatsapp text-primary-foreground rounded-full px-4 py-2 shadow-lg animate-float">
                  <span className="text-sm font-bold">-20°C</span>
                </div>
                <div className="absolute -bottom-4 -left-4 bg-secondary text-secondary-foreground rounded-full px-4 py-2 shadow-lg animate-float" style={{ animationDelay: '1s' }}>
                  <span className="text-sm font-bold">Economia</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Wave Bottom */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path
            d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="hsl(var(--background))"
          />
        </svg>
      </div>
    </section>
  );
}
