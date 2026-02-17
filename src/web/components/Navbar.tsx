import { ShieldCheck, Menu, X, Phone } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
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
          <div className="flex flex-col p-4 gap-4">
            <a href="#home" onClick={() => setIsOpen(false)} className="text-lg font-medium">Início</a>
            <a href="#quem-somos" onClick={() => setIsOpen(false)} className="text-lg font-medium">Quem Somos</a>
            <a href="#seguranca" onClick={() => setIsOpen(false)} className="text-lg font-medium">Segurança</a>
            <a href="#faq" onClick={() => setIsOpen(false)} className="text-lg font-medium">Dúvidas</a>
            <Button asChild className="bg-deep-blue text-white w-full">
              <a href="https://wa.me/5548991287760" target="_blank" rel="noopener noreferrer">
                <Phone className="w-4 h-4 mr-2" />
                Falar com Especialista
              </a>
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
