import { useState } from "react";

// Import all images
import ane2 from "@/assets/ane-2.jpg";
import ane3 from "@/assets/ane-3.jpg";
import ane4 from "@/assets/ane-4.jpg";
import ane5 from "@/assets/ane-5.jpg";
import ane6 from "@/assets/ane-6.jpg";
import ane7 from "@/assets/ane-7.jpg";
import ane8 from "@/assets/ane-8.jpg";
import ane9 from "@/assets/ane-9.jpg";
import ane10 from "@/assets/ane-10.jpg";
import ane11 from "@/assets/ane-11.jpg";
import ane12 from "@/assets/ane-12.jpg";
import ane13 from "@/assets/ane-13.jpg";
import ane14 from "@/assets/ane-14.jpg";
import ane15 from "@/assets/ane-15.jpg";
import ane16 from "@/assets/ane-16.jpg";
import ane17 from "@/assets/ane-17.jpg";
import ane18 from "@/assets/ane-18.jpg";
import ane19 from "@/assets/ane-19.jpg";
import ane20 from "@/assets/ane-20.jpg";
import ane21 from "@/assets/ane-21.jpg";
import ane22 from "@/assets/ane-22.jpg";
import ane23 from "@/assets/ane-23.jpg";
import ane24 from "@/assets/ane-24.jpg";
import ane25 from "@/assets/ane-25.jpg";
import ane26 from "@/assets/ane-26.jpg";
import ane27 from "@/assets/ane-27.jpg";

const MasonryGallery = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const images = [
    { src: ane2, quote: "Sua luz brilha em cada momento" },
    { src: ane3, quote: "Beleza que vem de dentro" },
    { src: ane4, quote: "Sorriso que aquece o coração" },
    { src: ane5, quote: "Energia contagiante" },
    { src: ane6, quote: "Presença que inspira" },
    { src: ane7, quote: "Alegria em estado puro" },
    { src: ane8, quote: "Momentos de pura felicidade" },
    { src: ane9, quote: "Sua autenticidade é inspiradora" },
    { src: ane10, quote: "Força e delicadeza juntas" },
    { src: ane11, quote: "Cada foto conta uma história" },
    { src: ane12, quote: "Radiante como sempre" },
    { src: ane13, quote: "Espontaneidade encantadora" },
    { src: ane14, quote: "Charme natural" },
    { src: ane15, quote: "Momentos únicos e especiais" },
    { src: ane16, quote: "Sua personalidade única" },
    { src: ane17, quote: "Beleza em cada detalhe" },
    { src: ane18, quote: "Energia positiva sempre" },
    { src: ane19, quote: "Sorrisos que marcam" },
    { src: ane20, quote: "Presença marcante" },
    { src: ane21, quote: "Momentos de pura alegria" },
    { src: ane22, quote: "Sua essência é especial" },
    { src: ane23, quote: "Leveza e graça" },
    { src: ane24, quote: "Cada momento é precioso" },
    { src: ane25, quote: "Sua luz interior" },
    { src: ane26, quote: "Memórias inesquecíveis" },
    { src: ane27, quote: "Você é única e especial" },
  ];

  return (
    <section className="py-20 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="heading-section">Galeria de Momentos Mágicos</h2>
          <div className="w-24 h-1 bg-gradient-lavender mx-auto rounded-full" />
        </div>
        
        {/* Masonry Grid using CSS Grid */}
        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {images.map((image, index) => (
            <div
              key={index}
              className="relative break-inside-avoid mb-4 group cursor-pointer"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div className="relative overflow-hidden rounded-xl shadow-card hover:shadow-glow transition-elegant">
                <img
                  src={image.src}
                  alt={`Momento especial ${index + 1}`}
                  className="w-full h-auto object-cover group-hover:scale-105 transition-elegant duration-700"
                  loading="lazy"
                />
                
                {/* Hover overlay with quote */}
                <div className={`absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/50 to-transparent flex items-end justify-center p-6 transition-elegant ${
                  hoveredIndex === index ? 'opacity-100' : 'opacity-0'
                }`}>
                  <p className="text-white text-center font-medium text-sm leading-relaxed transform transition-elegant duration-500 ${
                    hoveredIndex === index ? 'translate-y-0' : 'translate-y-4'
                  }">
                    "{image.quote}"
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MasonryGallery;