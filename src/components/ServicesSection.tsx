import { 
  Wrench, 
  Wind, 
  ShieldCheck, 
  Sparkles, 
  Headphones, 
  Home, 
  Building2 
} from 'lucide-react';

const services = [
  {
    icon: Wind,
    title: 'Instalação de Split',
    description: 'Instalação profissional de ar-condicionado split com garantia completa.',
  },
  {
    icon: Building2,
    title: 'Instalação Piso Teto',
    description: 'Instalação especializada para equipamentos piso teto comerciais.',
  },
  {
    icon: ShieldCheck,
    title: 'Manutenção Preventiva',
    description: 'Mantenha seu ar funcionando perfeitamente com revisões programadas.',
  },
  {
    icon: Wrench,
    title: 'Manutenção Corretiva',
    description: 'Reparo rápido e eficiente para seu ar-condicionado voltar a funcionar.',
  },
  {
    icon: Sparkles,
    title: 'Limpeza Técnica',
    description: 'Higienização completa para um ar mais puro e saudável.',
  },
  {
    icon: Headphones,
    title: 'Suporte Técnico',
    description: 'Atendimento especializado para tirar dúvidas e resolver problemas.',
  },
  {
    icon: Home,
    title: 'Residencial',
    description: 'Soluções completas para climatização da sua casa.',
  },
  {
    icon: Building2,
    title: 'Comercial',
    description: 'Climatização profissional para empresas e estabelecimentos.',
  },
];

export function ServicesSection() {
  return (
    <section id="servicos" className="section-padding bg-background">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block text-secondary font-semibold text-sm uppercase tracking-wider mb-4">
            Nossos Serviços
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Soluções Completas em{' '}
            <span className="gradient-text">Climatização</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Oferecemos todos os serviços que você precisa para manter seu ambiente sempre confortável.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="service-card group cursor-pointer"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center mb-4 group-hover:bg-secondary group-hover:scale-110 transition-all duration-300">
                <service.icon className="w-7 h-7 text-secondary group-hover:text-secondary-foreground transition-colors" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
