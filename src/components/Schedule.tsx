import { Card } from "@/components/ui/card";
import { Calendar, Clock, Play } from "lucide-react";

const Schedule = () => {
  const schedule = [
    {
      day: "Dia 1",
      date: "15 de Novembro",
      sessions: [
        {
          time: "19:00 - 20:30",
          title: "Fundamentos da Educação Digital",
          description: "Introdução às principais ferramentas e metodologias digitais",
          speaker: "Dr. Carlos Silva"
        },
        {
          time: "20:45 - 22:00",
          title: "Criando Conteúdo Interativo",
          description: "Como desenvolver materiais que prendem a atenção dos alunos",
          speaker: "Profa. Ana Santos"
        }
      ]
    },
    {
      day: "Dia 2",
      date: "16 de Novembro",
      sessions: [
        {
          time: "19:00 - 20:30",
          title: "Gamificação na Educação",
          description: "Transforme suas aulas em jogos envolventes",
          speaker: "Prof. Roberto Lima"
        },
        {
          time: "20:45 - 22:00",
          title: "Tecnologias Emergentes",
          description: "IA, Realidade Virtual e o futuro da educação",
          speaker: "Dra. Marina Costa"
        }
      ]
    },
    {
      day: "Dia 3",
      date: "17 de Novembro",
      sessions: [
        {
          time: "19:00 - 20:30",
          title: "Avaliação Digital",
          description: "Novas formas de avaliar o aprendizado dos alunos",
          speaker: "Prof. João Ferreira"
        },
        {
          time: "20:45 - 22:00",
          title: "Implementação Prática",
          description: "Como aplicar tudo que você aprendeu",
          speaker: "Equipe Professor Digital"
        }
      ]
    }
  ];

  return (
    <section id="programacao" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Programação{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Completa
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Três dias intensivos de aprendizado com os maiores especialistas 
            em educação digital do Brasil.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8">
          {schedule.map((day, dayIndex) => (
            <Card key={dayIndex} className="gradient-card border-border/20 shadow-card overflow-hidden">
              <div className="gradient-primary p-6">
                <div className="flex items-center justify-between text-primary-foreground">
                  <div>
                    <h3 className="text-2xl font-bold">{day.day}</h3>
                    <p className="text-primary-foreground/80">{day.date}</p>
                  </div>
                  <Calendar className="w-8 h-8" />
                </div>
              </div>
              
              <div className="p-6 space-y-6">
                {day.sessions.map((session, sessionIndex) => (
                  <div key={sessionIndex} className="border-l-4 border-primary/30 pl-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Clock className="w-4 h-4 text-primary" />
                      <span className="text-sm font-medium text-primary">{session.time}</span>
                    </div>
                    <h4 className="text-lg font-semibold mb-2">{session.title}</h4>
                    <p className="text-muted-foreground text-sm mb-2">{session.description}</p>
                    <div className="flex items-center gap-2">
                      <Play className="w-3 h-3 text-accent" />
                      <span className="text-sm text-accent font-medium">{session.speaker}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-4 bg-card/30 backdrop-blur-sm rounded-xl px-8 py-4 border border-border/20">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-primary" />
              <span className="font-semibold">Horário:</span>
              <span className="text-muted-foreground">19:00 - 22:00 (Brasília)</span>
            </div>
            <div className="w-px h-6 bg-border"></div>
            <div className="flex items-center gap-2">
              <Play className="w-5 h-5 text-accent" />
              <span className="font-semibold">Formato:</span>
              <span className="text-muted-foreground">100% Online</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Schedule;