import { Button } from "@/components/ui/button";
import { Play, Users, Calendar, Trophy } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with gradient overlay */}
      <div className="absolute inset-0 gradient-hero"></div>
      <div 
        className="absolute inset-0 opacity-20 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      ></div>
      
      {/* Floating elements */}
      <div className="absolute top-20 left-20 w-16 h-16 bg-primary/20 rounded-full animate-float"></div>
      <div className="absolute top-40 right-32 w-24 h-24 bg-accent/20 rounded-full animate-pulse-slow"></div>
      <div className="absolute bottom-32 left-16 w-20 h-20 bg-primary/30 rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
      
      <div className="container mx-auto px-4 text-center relative z-10 pt-20">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Evento On line {" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
               Professor Digital
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Descubra técnicas inovadoras com IA e ferramentas digitais para revolucionar 
            o aprendizado dos seus alunos no evento Professor Digital.
          </p>
          
          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-8 mb-12">
            <div className="flex items-center gap-2 text-lg">
             
              
            </div>
            <div className="flex items-center gap-2 text-lg">
              <Calendar className="w-6 h-6 text-accent" />
              <span><strong>3 dias</strong> de Conteúdo</span>
            </div>
            <div className="flex items-center gap-2 text-lg">
              
              
            </div>
          </div>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button variant="accent" size="lg" className="text-lg px-8 py-4">
              <Play className="w-5 h-5 mr-2" />
              
              <a href="https://docs.google.com/forms/d/e/1FAIpQLSfue-5DtMrtNFMRea7wJLi6Hcoqbz3w1bm4cVr-PyCdfUJ7PA/viewform?usp=header" className="text-muted-foreground hover:text-foreground transition-smooth">
              Inscrever-se Agora
          </a>
            </Button>
            
          </div>
          
          <p className="text-sm text-muted-foreground mt-6">
            🎯 Evento 100% Gratuito • 📅 15-17 de Novembro • 
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;