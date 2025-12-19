import { MessageCircle, Snowflake, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';

const whatsappNumber = '5527999999912';

const pricingItems = [
  {
    btu: '9.000 a 12.000 BTUs',
    price: 'R$ 780,00',
    type: 'Split',
    popular: false,
  },
  {
    btu: '18.000 a 22.000 BTUs',
    price: 'R$ 980,00',
    type: 'Split',
    popular: true,
  },
  {
    btu: '24.000 a 30.000 BTUs',
    price: 'R$ 1.180,00',
    type: 'Split',
    popular: false,
  },
];

const pisoTetoItems = [
  {
    btu: '33.000 a 36.000 BTUs',
    price: 'R$ 1.480,00',
    type: 'Piso Teto',
  },
  {
    btu: '42.000 a 46.000 BTUs',
    price: 'R$ 1.580,00',
    type: 'Piso Teto',
  },
  {
    btu: '52.000 a 56.000 BTUs',
    price: 'R$ 1.780,00',
    type: 'Piso Teto',
  },
  {
    btu: '58.000 a 60.000 BTUs',
    price: 'R$ 1.980,00',
    type: 'Piso Teto',
  },
];

export function PricingSection() {
  const getWhatsappLink = (btu: string, price: string) => {
    const message = encodeURIComponent(
      `Olá! Gostaria de solicitar um orçamento para instalação de ar-condicionado ${btu} (${price}).`
    );
    return `https://wa.me/${whatsappNumber}?text=${message}`;
  };

  return (
    <section id="valores" className="section-padding bg-frost">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block text-secondary font-semibold text-sm uppercase tracking-wider mb-4">
            Tabela de Valores
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Valores de{' '}
            <span className="gradient-text">Instalação</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Preços justos e transparentes. Confira nossa tabela de valores para instalação.
          </p>
        </div>

        {/* Split Pricing */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center">
              <Snowflake className="w-5 h-5 text-secondary-foreground" />
            </div>
            <h3 className="text-xl font-bold text-foreground">Ar-Condicionado Split</h3>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {pricingItems.map((item, index) => (
              <div
                key={index}
                className={`relative rounded-2xl p-6 transition-all duration-300 ${
                  item.popular
                    ? 'bg-gradient-to-br from-primary to-secondary text-primary-foreground shadow-2xl scale-105 z-10'
                    : 'bg-card shadow-lg hover:shadow-xl hover:-translate-y-1 border border-border'
                }`}
              >
                {item.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-whatsapp text-primary-foreground text-xs font-bold px-4 py-1 rounded-full shadow-lg">
                      MAIS VENDIDO
                    </span>
                  </div>
                )}
                
                <div className="flex items-center gap-2 mb-4">
                  <Zap className={`w-5 h-5 ${item.popular ? 'text-primary-foreground' : 'text-secondary'}`} />
                  <span className={`text-sm font-medium ${item.popular ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>
                    {item.type}
                  </span>
                </div>
                
                <p className={`text-lg font-semibold mb-2 ${item.popular ? 'text-primary-foreground' : 'text-foreground'}`}>
                  {item.btu}
                </p>
                
                <p className={`text-3xl font-extrabold mb-6 price-hover-blue ${item.popular ? 'text-primary-foreground' : 'gradient-text'}`}>
                  {item.price}
                </p>
                
                <Button
                  asChild
                  className={`w-full rounded-full font-semibold ${
                    item.popular
                      ? 'bg-primary-foreground text-primary hover:bg-primary-foreground/90'
                      : 'bg-whatsapp hover:bg-whatsapp-hover text-primary-foreground'
                  }`}
                >
                  <a
                    href={getWhatsappLink(item.btu, item.price)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Solicitar
                  </a>
                </Button>
              </div>
            ))}
          </div>
        </div>

        {/* Piso Teto Pricing */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
              <Snowflake className="w-5 h-5 text-primary-foreground" />
            </div>
            <h3 className="text-xl font-bold text-foreground">Ar-Condicionado Piso Teto</h3>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pisoTetoItems.map((item, index) => (
              <div
                key={index}
                className="bg-card rounded-2xl p-6 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-border"
              >
                <div className="flex items-center gap-2 mb-4">
                  <Zap className="w-5 h-5 text-primary" />
                  <span className="text-sm font-medium text-muted-foreground">{item.type}</span>
                </div>
                
                <p className="text-lg font-semibold text-foreground mb-2">{item.btu}</p>
                <p className="text-2xl font-extrabold gradient-text mb-6 price-hover-blue">{item.price}</p>
                
                <Button
                  asChild
                  variant="outline"
                  className="w-full rounded-full font-semibold border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground"
                >
                  <a
                    href={getWhatsappLink(item.btu, item.price)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Solicitar
                  </a>
                </Button>
              </div>
            ))}
          </div>
        </div>

        {/* Disclaimer */}
        <p className="text-center text-muted-foreground text-sm mt-10 max-w-2xl mx-auto">
          * Os valores podem variar conforme local, estrutura e condições específicas da instalação. 
          Solicite um orçamento personalizado para seu caso.
        </p>
      </div>
    </section>
  );
}
