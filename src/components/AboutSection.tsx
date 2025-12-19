import { Check, Target, Users, Award } from 'lucide-react';

const highlights = [
  'Mais de 500 instalações realizadas',
  'Equipe técnica especializada',
  'Atendimento personalizado',
  'Compromisso com a qualidade',
];

const stats = [
  { icon: Users, value: '500+', label: 'Clientes Atendidos' },
  { icon: Target, value: '100%', label: 'Foco no Cliente' },
  { icon: Award, value: '5★', label: 'Avaliação Média' },
];

export function AboutSection() {
  return (
    <section id="sobre" className="section-padding bg-frost">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image/Visual Side */}
          <div className="relative">
            <div className="relative">
              {/* Main Card */}
              <div className="bg-gradient-to-br from-primary to-secondary rounded-3xl p-8 text-primary-foreground shadow-2xl">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-primary-foreground/20 rounded-2xl flex items-center justify-center">
                    <span className="text-3xl font-extrabold">R</span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">REFRIMAX</h3>
                    <p className="text-primary-foreground/80 text-sm">Climatização Profissional</p>
                  </div>
                </div>
                
                <p className="text-primary-foreground/90 leading-relaxed mb-6">
                  Soluções completas em climatização para residências e empresas. 
                  Qualidade, segurança e satisfação garantida.
                </p>
                
                <div className="grid grid-cols-3 gap-4">
                  {stats.map((stat) => (
                    <div key={stat.label} className="text-center">
                      <div className="w-10 h-10 mx-auto bg-primary-foreground/20 rounded-xl flex items-center justify-center mb-2">
                        <stat.icon className="w-5 h-5" />
                      </div>
                      <p className="text-xl font-bold">{stat.value}</p>
                      <p className="text-xs text-primary-foreground/70">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Floating Badge */}
              <div className="absolute -bottom-4 -right-4 bg-whatsapp text-primary-foreground rounded-2xl px-6 py-3 shadow-xl animate-float">
                <p className="text-sm font-bold">Vila Velha/ES</p>
              </div>
            </div>
          </div>

          {/* Content Side */}
          <div>
            <span className="inline-block text-secondary font-semibold text-sm uppercase tracking-wider mb-4">
              Sobre a Empresa
            </span>
            
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Sua Parceira em{' '}
              <span className="gradient-text">Climatização</span>
            </h2>
            
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              A <strong className="text-foreground">REFRIMAX</strong> atua no mercado de climatização 
              oferecendo soluções completas em instalação e manutenção de ar-condicionado split.
            </p>
            
            <p className="text-muted-foreground leading-relaxed mb-8">
              Nosso compromisso é entregar serviços de alta qualidade, com segurança, 
              eficiência e total satisfação do cliente. Trabalhamos com dedicação para 
              proporcionar o melhor conforto térmico para sua casa ou empresa.
            </p>

            {/* Highlights */}
            <ul className="grid sm:grid-cols-2 gap-4">
              {highlights.map((highlight) => (
                <li key={highlight} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-secondary" />
                  </div>
                  <span className="text-foreground font-medium">{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
