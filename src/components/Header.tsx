import { Button } from "@/components/ui/button";

const Header = () => {
  return (
    <header className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border/20">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 gradient-primary rounded-lg flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-sm">PD</span>
          </div>
          <span className="text-xl font-bold">Professor Digital</span>
        </div>
        
        <nav className="hidden md:flex items-center space-x-8">
          <a href="#sobre" className="text-muted-foreground hover:text-foreground transition-smooth">
            Sobre
          </a>
          <a href="#beneficios" className="text-muted-foreground hover:text-foreground transition-smooth">
            Benefícios
          </a>
          <a href="#programacao" className="text-muted-foreground hover:text-foreground transition-smooth">
            Programação
          </a>
          <a href="https://docs.google.com/forms/d/e/1FAIpQLSfue-5DtMrtNFMRea7wJLi6Hcoqbz3w1bm4cVr-PyCdfUJ7PA/viewform?usp=header" className="text-muted-foreground hover:text-foreground transition-smooth">
            Inscrição
          </a>
        </nav>
        
        <Button variant="hero" size="sm">
          Garantir Vaga
        </Button>
      </div>
    </header>
  );
};

export default Header;