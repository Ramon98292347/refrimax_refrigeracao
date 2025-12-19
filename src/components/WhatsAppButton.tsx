import { MessageCircle } from 'lucide-react';

const whatsappNumber = '5527999999912';
const whatsappMessage = encodeURIComponent('Olá! Gostaria de solicitar um orçamento para ar-condicionado.');

export function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-50 bg-whatsapp text-primary-foreground p-4 rounded-full shadow-2xl hover:bg-whatsapp-hover hover:scale-110 transition-all duration-300 animate-[pulse-whatsapp_2s_infinite]"
      aria-label="Falar no WhatsApp"
    >
      <MessageCircle className="w-7 h-7" />
    </a>
  );
}
