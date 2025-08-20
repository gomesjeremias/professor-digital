import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-background border-t border-border/20 py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 gradient-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">PD</span>
              </div>
              <span className="text-xl font-bold">Professor Digital</span>
            </div>
            <p className="text-muted-foreground mb-4">
              Transformando a educação através da tecnologia. 
              Capacitando professores para o futuro do ensino.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Contato</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-primary" />
                <span className="text-muted-foreground">contato@professordigital.com</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-primary" />
                <span className="text-muted-foreground">(11) 99999-9999</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-primary" />
                <span className="text-muted-foreground">Brasil</span>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Links Úteis</h4>
            <div className="space-y-2">
              <a href="#" className="block text-muted-foreground hover:text-foreground transition-smooth">
                Política de Privacidade
              </a>
              <a href="#" className="block text-muted-foreground hover:text-foreground transition-smooth">
                Termos de Uso
              </a>
              <a href="#" className="block text-muted-foreground hover:text-foreground transition-smooth">
                FAQ
              </a>
              <a href="#" className="block text-muted-foreground hover:text-foreground transition-smooth">
                Suporte
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-border/20 pt-8 text-center">
          <p className="text-muted-foreground">
            © 2024 Professor Digital. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;