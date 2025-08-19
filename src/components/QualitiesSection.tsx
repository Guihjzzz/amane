import { Heart, Sparkles, Shield } from "lucide-react";

const QualitiesSection = () => {
  const qualities = [
    {
      icon: Shield,
      title: "Força que Inspira",
      description: "Sua determinação e capacidade de superar desafios são uma inspiração para todos ao seu redor."
    },
    {
      icon: Sparkles,
      title: "Sorriso Contagiante", 
      description: "Sua alegria ilumina qualquer ambiente e seu sorriso tem o poder de melhorar o dia de qualquer um."
    },
    {
      icon: Heart,
      title: "Coração Gigante",
      description: "Sua lealdade, empatia e a forma como você cuida das pessoas que ama são suas marcas registradas."
    }
  ];

  return (
    <section className="py-20 px-6 bg-gradient-soft">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="heading-section">Uma Amiga Inesquecível</h2>
          <div className="w-24 h-1 bg-gradient-lavender mx-auto rounded-full" />
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {qualities.map((quality, index) => {
            const IconComponent = quality.icon;
            return (
              <div 
                key={index}
                className="group bg-card rounded-2xl p-8 shadow-card hover:shadow-glow transition-elegant hover:-translate-y-2"
              >
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-lavender rounded-full mb-6 group-hover:scale-110 transition-elegant">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="heading-card group-hover:text-accent transition-elegant">
                    {quality.title}
                  </h3>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    {quality.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default QualitiesSection;