import { ShieldCheck, Instagram, Facebook, Phone, MapPin, Mail, ArrowRight, MessageCircle, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="bg-deep-blue text-white pt-24 pb-12">
      <div className="container mx-auto px-4 md:px-6">
        {/* CTA Section within Footer area but visually distinct */}
        <div className="relative bg-white rounded-[2rem] md:rounded-[3rem] p-6 md:p-16 mb-16 md:mb-24 overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 rounded-full blur-3xl -z-0" />
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-12 items-center text-deep-blue">
             <div className="space-y-6">
                <h3 className="text-3xl md:text-5xl font-heading font-bold leading-tight">Pronto para <span className="text-gold italic">Evoluir</span> seu jogo?</h3>
                <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                   Fale com um de nossos especialistas e receba uma consultoria técnica personalizada. Atendimento humano, técnico e focado no seu resultado.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 pt-2 md:pt-4">
                   <Button asChild size="lg" className="bg-[#25D366] hover:bg-[#128C7E] text-white h-14 md:h-16 px-8 rounded-full text-lg font-bold shadow-lg shadow-green-500/20 group w-full sm:w-auto">
                      <a href="https://wa.me/5548991287760" target="_blank" rel="noopener noreferrer">
                        <MessageCircle className="w-5 h-5 md:w-6 md:h-6 mr-2" />
                        WhatsApp
                        <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                      </a>
                   </Button>
                   <Button asChild variant="outline" size="lg" className="border-deep-blue text-deep-blue h-14 md:h-16 px-8 rounded-full text-lg font-bold hover:bg-deep-blue/5 w-full sm:w-auto">
                      <a href="tel:5548991287760">
                        <Phone className="w-4 h-4 md:w-5 md:h-5 mr-2" />
                        (48) 99128-7760
                      </a>
                   </Button>
                </div>
             </div>
             <div className="bg-deep-blue/5 p-6 md:p-8 rounded-[1.5rem] md:rounded-[2rem] border border-deep-blue/10 space-y-6">
                <h4 className="text-lg md:text-xl font-bold flex items-center gap-2">
                   <MapPin className="w-5 h-5 text-gold" />
                   Visite nossa Loja Física
                </h4>
                <div className="space-y-4">
                  <p className="text-muted-foreground text-sm leading-relaxed">
                     Rua Santos Saraiva 469, Loja 17 - Estreito - Florianópolis - Santa Catarina - Brasil
                  </p>
                  <div className="flex items-center gap-3 bg-white p-4 rounded-xl border border-deep-blue/5 shadow-sm">
                     <Clock className="w-5 h-5 text-gold shrink-0" />
                     <div>
                        <p className="text-[10px] uppercase tracking-wider font-bold text-muted-foreground">Horário de Atendimento</p>
                        <p className="text-xs md:text-sm font-bold text-deep-blue">Seg-Sex: 09h-12h | 13:30h-17:30h</p>
                     </div>
                  </div>
                </div>
                <div className="pt-2 md:pt-4 flex items-center gap-3 text-[9px] md:text-[10px] font-bold uppercase tracking-[0.15em] md:tracking-[0.2em] text-gold">
                   <span>Confiança Absoluta</span>
                   <div className="w-1 h-1 bg-gold rounded-full" />
                   <span>Qualidade Elite</span>
                </div>
             </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-t border-white/10 pt-16">
          <div className="col-span-1 md:col-span-1 space-y-6">
            <div className="flex items-center gap-2">
              <div className="bg-white/10 p-2 rounded-lg">
                <ShieldCheck className="w-6 h-6 text-gold" />
              </div>
              <span className="font-heading text-xl font-bold tracking-tight text-white uppercase">
                ESPORTE<span className="text-gold">LAND</span>
              </span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              Referência nacional em produtos premium de esportes de raquete. Onde a ciência e a performance se encontram em Florianópolis.
            </p>
            <div className="flex gap-4">
               <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-gold/20 transition-colors">
                  <Instagram className="w-5 h-5" />
               </a>
               <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-gold/20 transition-colors">
                  <Facebook className="w-5 h-5" />
               </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Navegação</h4>
            <ul className="space-y-4 text-white/60 text-sm">
              <li><a href="#home" className="hover:text-gold transition-colors">Início</a></li>
              <li><a href="#quem-somos" className="hover:text-gold transition-colors">Quem Somos</a></li>
              <li><a href="#seguranca" className="hover:text-gold transition-colors">Segurança</a></li>
              <li><a href="#faq" className="hover:text-gold transition-colors">Dúvidas</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Categorias</h4>
            <ul className="space-y-4 text-white/60 text-sm">
              <li><a href="#" className="hover:text-gold transition-colors">Beach Tennis</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Padel</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Pickleball</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Tênis</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Contato</h4>
            <ul className="space-y-4 text-white/60 text-sm">
              <li className="flex items-center gap-3">
                 <Phone className="w-4 h-4 text-gold" />
                 <span>(48) 99128-7760</span>
              </li>
              <li className="flex items-center gap-3">
                 <Mail className="w-4 h-4 text-gold" />
                 <span>contato@esporteland.com.br</span>
              </li>
              <li className="flex items-start gap-3">
                 <MapPin className="w-4 h-4 text-gold shrink-0 mt-1" />
                 <span>Rua Santos Saraiva 469, Loja 17 - Estreito - Florianópolis/SC</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-24 pt-8 border-t border-white/10 text-center text-white/40 text-xs">
          <p>© {new Date().getFullYear()} Esporteland. Todos os direitos reservados. CNPJ 00.000.000/0001-00</p>
        </div>
      </div>
    </footer>
  );
}
