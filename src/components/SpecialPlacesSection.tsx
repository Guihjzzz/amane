import { MapPin, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const SpecialPlacesSection = () => {
  const places = [
    {
      title: "Onde nossa jornada escolar brilhou",
      description: "Lembranças incríveis de um lugar que fez parte da nossa história.",
      mapUrl: "https://maps.app.goo.gl/SDvtR6nLiLJJMJd16"
    },
    {
      title: "Aquele Canto Especial", 
      description: "Um lugar que guarda momentos e risadas que nunca esqueceremos.",
      mapUrl: "https://maps.app.goo.gl/k9HBAumMtqYjin9w9"
    }
  ];

  return (
    <section className="py-20 px-6 bg-gradient-soft">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="heading-section">Mapa de Memórias</h2>
          <div className="w-24 h-1 bg-gradient-lavender mx-auto rounded-full" />
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {places.map((place, index) => (
            <div 
              key={index}
              className="group bg-card rounded-2xl p-8 shadow-card hover:shadow-glow transition-elegant hover:-translate-y-2"
            >
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-lavender rounded-full mb-6 group-hover:scale-110 transition-elegant">
                  <MapPin className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="heading-card group-hover:text-accent transition-elegant mb-4">
                  {place.title}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {place.description}
                </p>
                
                <Button 
                  variant="outline"
                  className="bg-gradient-lavender border-none text-white hover:bg-accent hover:scale-105 transition-elegant shadow-soft"
                  onClick={() => window.open(place.mapUrl, '_blank')}
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Ver no Mapa
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SpecialPlacesSection;