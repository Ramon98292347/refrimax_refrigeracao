import { MapPin, CheckCircle } from 'lucide-react';

const areas = [
  'Praia da Costa',
  'Itapuã',
  'Itaparica',
  'Centro',
  'Glória',
  'Paul',
  'Coqueiral de Itaparica',
  'Santa Mônica',
  'Jardim América',
  'Divino Espírito Santo',
  'Boa Vista',
  'E toda região metropolitana',
];

export function ServiceAreaSection() {
  return (
    <section className="section-padding gradient-hero text-primary-foreground">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <span className="inline-block text-secondary font-semibold text-sm uppercase tracking-wider mb-4">
              Área de Atendimento
            </span>
            
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Atendemos{' '}
              <span className="text-secondary">Vila Velha/ES</span>{' '}
              e Região
            </h2>
            
            <p className="text-primary-foreground/80 text-lg leading-relaxed mb-8">
              Nossa equipe está pronta para atender você em Vila Velha e toda a região 
              metropolitana da Grande Vitória. Conte conosco para levar conforto térmico 
              até sua casa ou empresa.
            </p>

            {/* Areas Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {areas.map((area) => (
                <div key={area} className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-secondary flex-shrink-0" />
                  <span className="text-sm text-primary-foreground/90">{area}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Map Visual */}
          <div className="relative">
            <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-3xl p-8 border border-primary-foreground/20">
              {/* Map Placeholder */}
              <div className="aspect-square relative bg-gradient-to-br from-primary-foreground/5 to-primary-foreground/10 rounded-2xl overflow-hidden">
                {/* Stylized Map */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    {/* Location Pin */}
                    <div className="w-20 h-20 rounded-full bg-secondary/30 animate-ping absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                    <div className="relative z-10 w-16 h-16 bg-secondary rounded-full flex items-center justify-center shadow-xl">
                      <MapPin className="w-8 h-8 text-secondary-foreground" />
                    </div>
                  </div>
                </div>
                
                {/* Map Grid Lines */}
                <div className="absolute inset-0 opacity-20">
                  {[...Array(6)].map((_, i) => (
                    <div
                      key={`h-${i}`}
                      className="absolute w-full h-px bg-primary-foreground"
                      style={{ top: `${(i + 1) * 16.66}%` }}
                    />
                  ))}
                  {[...Array(6)].map((_, i) => (
                    <div
                      key={`v-${i}`}
                      className="absolute h-full w-px bg-primary-foreground"
                      style={{ left: `${(i + 1) * 16.66}%` }}
                    />
                  ))}
                </div>
              </div>
              
              {/* Location Badge */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-card text-foreground rounded-full px-6 py-3 shadow-xl flex items-center gap-2">
                <MapPin className="w-5 h-5 text-secondary" />
                <span className="font-semibold">Vila Velha/ES</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
