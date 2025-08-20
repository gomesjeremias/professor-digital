import { Card } from "@/components/ui/card";
import { CheckCircle, Zap, Users, Award, Video, Download } from "lucide-react";

const Benefits = () => {
  const benefits = [
    {
      icon: Zap,
      title: "Aulas Mais Dinâmicas",
      description: "Transforme aulas monótonas em experiências interativas e envolventes"
    },
    {
      icon: Users,
      title: "Maior Engajamento",
      description: "Aumente a participação dos alunos com técnicas comprovadas"
    },
    {
      icon: CheckCircle,
      title: "Resultados Garantidos",
      description: "Metodologia testada com milhares de professores"
    }
  ];

  return (
    <section id="beneficios" className="py-20 gradient-hero">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            O que você vai{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              conquistar
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Cada módulo foi cuidadosamente desenvolvido para entregar resultados 
            tangíveis na sua prática pedagógica.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => {
            const IconComponent = benefit.icon;
            return (
              <Card 
                key={index} 
                className="p-6 gradient-card border-border/20 shadow-card hover:shadow-primary transition-smooth hover:scale-105"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 gradient-primary rounded-lg flex items-center justify-center flex-shrink-0">
                    <IconComponent className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">{benefit.title}</h3>
                    <p className="text-muted-foreground text-sm">{benefit.description}</p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
        
        <div className="mt-16 text-center">
          
        </div>
      </div>
    </section>
  );
};

export default Benefits;