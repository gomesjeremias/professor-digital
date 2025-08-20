import { Card } from "@/components/ui/card";
import { Lightbulb, Target, Rocket } from "lucide-react";

const About = () => {
  return (
    <section id="sobre" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Sobre o{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Professor Digital
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Um evento transformador que capacita educadores com as mais modernas 
            técnicas digitais para criar experiências de aprendizado inesquecíveis.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <Card className="p-8 text-center gradient-card border-border/20 shadow-card">
            <div className="w-16 h-16 gradient-primary rounded-full flex items-center justify-center mx-auto mb-6">
              <Lightbulb className="w-8 h-8 text-primary-foreground" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Inovação</h3>
            <p className="text-muted-foreground">
              Explore as mais recentes tecnologias educacionais e metodologias 
              inovadoras que transformam o ensino tradicional.
            </p>
          </Card>
          
          <Card className="p-8 text-center gradient-card border-border/20 shadow-card">
            <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-6">
              <Target className="w-8 h-8 text-accent-foreground" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Foco Prático</h3>
            <p className="text-muted-foreground">
              Aprenda técnicas que podem ser aplicadas imediatamente em suas aulas, 
              com exemplos reais e casos de sucesso.
            </p>
          </Card>
          
          <Card className="p-8 text-center gradient-card border-border/20 shadow-card">
            <div className="w-16 h-16 gradient-primary rounded-full flex items-center justify-center mx-auto mb-6">
              <Rocket className="w-8 h-8 text-primary-foreground" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Resultados</h3>
            <p className="text-muted-foreground">
              Aumente o engajamento dos alunos em até 300% e transforme 
              completamente a dinâmica das suas aulas.
            </p>
          </Card>
        </div>
        
        
      </div>
    </section>
  );
};

export default About;