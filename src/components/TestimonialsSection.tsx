import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Carlos Eduardo',
    location: 'Praia da Costa, Vila Velha',
    rating: 5,
    text: 'Atendimento excelente! Técnico muito profissional e pontual. A instalação ficou perfeita e o preço foi justo. Recomendo!',
    avatar: 'CE',
  },
  {
    name: 'Maria Fernanda',
    location: 'Itapuã, Vila Velha',
    rating: 5,
    text: 'Serviço de primeira qualidade. O técnico explicou tudo com paciência e deixou o ambiente super organizado após a instalação.',
    avatar: 'MF',
  },
  {
    name: 'Roberto Silva',
    location: 'Centro, Vila Velha',
    rating: 5,
    text: 'Contratei para minha empresa e fiquei muito satisfeito. Instalaram 3 aparelhos em um dia com muita eficiência. Super indico!',
    avatar: 'RS',
  },
  {
    name: 'Ana Paula',
    location: 'Glória, Vila Velha',
    rating: 5,
    text: 'Atendimento rápido e serviço impecável. O ar está funcionando perfeitamente. Ótimo custo-benefício!',
    avatar: 'AP',
  },
];

export function TestimonialsSection() {
  return (
    <section id="avaliacoes" className="section-padding bg-background">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block text-secondary font-semibold text-sm uppercase tracking-wider mb-4">
            Avaliações
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            O Que Nossos{' '}
            <span className="gradient-text">Clientes Dizem</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            A satisfação dos nossos clientes é nossa maior recompensa.
          </p>
          
          {/* Overall Rating */}
          <div className="inline-flex items-center gap-2 bg-secondary/10 rounded-full px-6 py-3 mt-6">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <span className="font-bold text-foreground">5.0</span>
            <span className="text-muted-foreground">• Avaliação média</span>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-card rounded-2xl p-8 shadow-lg border border-border hover:shadow-xl hover:border-secondary/30 transition-all duration-300"
            >
              {/* Quote Icon */}
              <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center mb-6">
                <Quote className="w-6 h-6 text-secondary" />
              </div>
              
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              
              {/* Text */}
              <p className="text-foreground leading-relaxed mb-6">
                "{testimonial.text}"
              </p>
              
              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-primary-foreground font-bold">
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
