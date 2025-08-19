const FooterSection = () => {
  return (
    <footer className="py-16 px-6 bg-gradient-hero">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-8">
          <p className="text-2xl md:text-3xl font-elegant font-semibold text-foreground leading-relaxed">
            Amanda, que este site seja um lembrete constante do quão especial e amada você é. 
            Nunca duvide do seu potencial!
          </p>
        </div>
        
        <div className="relative">
          <div className="w-32 h-px bg-gradient-lavender mx-auto mb-6" />
          
          <p className="text-muted-foreground text-lg">
            Feito com muito carinho pelo seu amigo, 
            <span className="text-primary font-medium ml-1">Guilherme Lima</span>
          </p>
          
          {/* Decorative hearts */}
          <div className="flex justify-center space-x-2 mt-6">
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            <div className="w-2 h-2 bg-accent rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
            <div className="w-2 h-2 bg-primary-glow rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;