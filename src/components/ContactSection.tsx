import { MapPin, Phone, Mail, MessageCircle, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';

const whatsappNumber = '5527999999912';
const whatsappMessage = encodeURIComponent('Olá! Gostaria de solicitar um orçamento para ar-condicionado.');

const contactInfo = [
  {
    icon: MapPin,
    title: 'Endereço',
    content: 'Rua Bernardino Monteiro, nº 59',
    subcontent: 'Paul – Vila Velha/ES – CEP 29115-102',
  },
  {
    icon: Phone,
    title: 'Telefone / WhatsApp',
    content: '(27) 9 9999-9912',
    subcontent: 'Atendimento de Seg a Sáb',
  },
  {
    icon: Mail,
    title: 'E-mail',
    content: 'refrimax34@gmail.com',
    subcontent: 'Responderemos em até 24h',
  },
  {
    icon: Clock,
    title: 'Horário de Atendimento',
    content: 'Segunda a Sábado',
    subcontent: '08:00 às 18:00',
  },
];

export function ContactSection() {
  return (
    <section id="contato" className="section-padding bg-frost">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block text-secondary font-semibold text-sm uppercase tracking-wider mb-4">
            Fale Conosco
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Entre em{' '}
            <span className="gradient-text">Contato</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Estamos prontos para atender você. Solicite seu orçamento agora mesmo!
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {contactInfo.map((info, index) => (
            <div
              key={index}
              className="bg-card rounded-2xl p-6 shadow-lg border border-border hover:shadow-xl hover:border-secondary/30 transition-all duration-300 text-center"
            >
              <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center mx-auto mb-4">
                <info.icon className="w-7 h-7 text-secondary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">{info.title}</h3>
              <p className="text-foreground font-medium">{info.content}</p>
              <p className="text-sm text-muted-foreground">{info.subcontent}</p>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-primary to-secondary rounded-3xl p-8 md:p-12 text-center text-primary-foreground shadow-2xl">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Pronto para ter mais conforto?
          </h3>
          <p className="text-primary-foreground/80 text-lg mb-8 max-w-xl mx-auto">
            Solicite seu orçamento agora mesmo pelo WhatsApp e tenha um atendimento rápido e personalizado.
          </p>
          
          <Button
            asChild
            size="lg"
            className="bg-whatsapp hover:bg-whatsapp-hover text-primary-foreground font-bold rounded-full px-10 shadow-xl hover:shadow-2xl transition-all text-lg"
          >
            <a
              href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3"
            >
              <MessageCircle className="w-6 h-6" />
              Chamar no WhatsApp Agora
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
