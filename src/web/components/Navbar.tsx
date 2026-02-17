import { ShieldCheck, Menu, X, Phone, Clock } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50">
      <div className="bg-deep-blue text-white py-2 border-b border-white/10 hidden md:block">
        <div className="container mx-auto px-4 md:px-6 flex justify-between items-center text-[10px] font-bold uppercase tracking-[0.2em]">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <Clock className="w-3 h-3 text-gold" />
              Seg-Sex: 09h-12h | 13:30h-17:30h
            </span>
            <span className="text-white/40">|</span>
            <span className="text-gold">Referência nacional em produtos premium</span>
          </div>
          <div className="flex items-center gap-4">
             <span>Florianópolis, SC</span>
          </div>
        </div>
      </div>
      <div className="bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-2">
              <div className="bg-deep-blue p-2 rounded-lg">
                <ShieldCheck className="w-6 h-6 text-gold" />
              </div>
              <span className="font-heading text-xl font-bold tracking-tight text-deep-blue">
                ESPORTE<span className="text-gold">LAND</span>
              </span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#home" className="text-sm font-medium hover:text-gold transition-colors">Início</a>
              <a href="#quem-somos" className="text-sm font-medium hover:text-gold transition-colors">Quem Somos</a>
              <a href="#seguranca" className="text-sm font-medium hover:text-gold transition-colors">Segurança</a>
              <a href="#faq" className="text-sm font-medium hover:text-gold transition-colors">Dúvidas</a>
              <Button asChild className="bg-deep-blue hover:bg-deep-blue/90 text-white rounded-full px-6">
                <a href="https://wa.me/5548991287760" target="_blank" rel="noopener noreferrer">
                  <Phone className="w-4 h-4 mr-2" />
                  Falar com Especialista
                </a>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button onClick={() => setIsOpen(!isOpen)} className="p-2">
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {isOpen && (
          <div className="md:hidden bg-background border-b border-border animate-in slide-in-from-top duration-300">
            <div className="flex flex-col p-6 gap-6">
              <div className="bg-gold/10 p-4 rounded-2xl mb-2">
                <p className="text-[10px] font-bold text-gold uppercase tracking-widest mb-1">Horário de Atendimento</p>
                <p className="text-sm font-bold text-deep-blue">Seg-Sex: 09h-12h | 13:30h-17:30h</p>
              </div>
              <div className="flex flex-col gap-4">
                <a href="#home" onClick={() => setIsOpen(false)} className="text-xl font-bold text-deep-blue hover:text-gold transition-colors">Início</a>
                <a href="#quem-somos" onClick={() => setIsOpen(false)} className="text-xl font-bold text-deep-blue hover:text-gold transition-colors">Quem Somos</a>
                <a href="#seguranca" onClick={() => setIsOpen(false)} className="text-xl font-bold text-deep-blue hover:text-gold transition-colors">Segurança</a>
                <a href="#faq" onClick={() => setIsOpen(false)} className="text-xl font-bold text-deep-blue hover:text-gold transition-colors">Dúvidas</a>
              </div>
              <Button asChild size="lg" className="bg-deep-blue text-white w-full h-14 rounded-full text-lg shadow-lg shadow-deep-blue/20">
                <a href="https://wa.me/5548991287760" target="_blank" rel="noopener noreferrer">
                  <Phone className="w-5 h-5 mr-2" />
                  Falar com Especialista
                </a>
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
