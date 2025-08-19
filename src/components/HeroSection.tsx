import heroImage from "@/assets/ane-1.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with hero image */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-hero z-10" />
        <img 
          src={heroImage} 
          alt="Amanda" 
          className="w-full h-full object-cover opacity-20"
        />
      </div>
      
      {/* Content */}
      <div className="relative z-20 text-center px-6 max-w-4xl mx-auto">
        <div className="animate-float">
          <h1 className="heading-hero mb-8">
            Para Amanda:<br />
            Um Universo de Inspiração
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed font-light">
            Um pequeno espaço para celebrar a pessoa incrível que você é e a luz que você espalha no mundo.
          </p>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-1/2 left-10 w-2 h-2 bg-primary rounded-full animate-pulse" />
        <div className="absolute top-1/3 right-20 w-3 h-3 bg-accent rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-1/3 left-1/4 w-1 h-1 bg-primary-glow rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full animate-bounce mt-2" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;