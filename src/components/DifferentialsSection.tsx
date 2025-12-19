import { 
  ShieldCheck, 
  Clock, 
  Award, 
  Wrench, 
  HandCoins, 
  HeadphonesIcon 
} from 'lucide-react';

const differentials = [
  {
    icon: ShieldCheck,
    title: 'Garantia no Serviço',
    description: 'Todos os nossos serviços possuem garantia para sua total tranquilidade.',
  },
  {
    icon: Clock,
    title: 'Atendimento Rápido',
    description: 'Respondemos rapidamente e agendamos no melhor horário para você.',
  },
  {
    icon: Award,
    title: 'Profissionais Qualificados',
    description: 'Equipe técnica treinada e certificada para o melhor atendimento.',
  },
  {
    icon: Wrench,
    title: 'Equipamentos Adequados',
    description: 'Utilizamos ferramentas e equipamentos de alta qualidade.',
  },
  {
    icon: HandCoins,
    title: 'Transparência nos Preços',
    description: 'Orçamento claro e sem surpresas. Você sabe exatamente o que está pagando.',
  },
  {
    icon: HeadphonesIcon,
    title: 'Suporte Pós-Instalação',
    description: 'Continuamos ao seu lado mesmo após a conclusão do serviço.',
  },
];

export function DifferentialsSection() {
  return (
    <section id="diferenciais" className="section-padding bg-background">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block text-secondary font-semibold text-sm uppercase tracking-wider mb-4">
            Por Que Nos Escolher
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Nossos{' '}
            <span className="gradient-text">Diferenciais</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Trabalhamos com excelência para entregar o melhor serviço para você.
          </p>
        </div>

        {/* Differentials Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {differentials.map((item, index) => (
            <div
              key={item.title}
              className="group relative bg-card rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-border hover:border-secondary/30 overflow-hidden"
            >
              {/* Background Decoration */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-500" />
              
              <div className="relative">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center mb-6 group-hover:from-primary group-hover:to-secondary transition-all duration-300">
                  <item.icon className="w-8 h-8 text-secondary group-hover:text-primary-foreground transition-colors duration-300" />
                </div>
                
                <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
