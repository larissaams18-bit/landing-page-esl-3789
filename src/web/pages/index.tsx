import { ShieldCheck, Award, Zap, MapPin, CheckCircle2, ArrowRight, Play, ShoppingBag, Star, X, ChevronDown, MessageCircle, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";

export default function Index() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground selection:bg-gold/30 selection:text-deep-blue">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section id="home" className="relative pt-24 pb-16 md:pt-48 md:pb-32 overflow-hidden">
          {/* Background Decorative Elements */}
          <div className="absolute top-0 right-0 -z-10 w-full h-full">
            <div className="absolute top-[-10%] right-[-5%] w-[50%] h-[80%] bg-deep-blue/5 rounded-full blur-[120px]" />
            <div className="absolute bottom-[-10%] left-[-5%] w-[40%] h-[60%] bg-gold/5 rounded-full blur-[100px]" />
            <div className="absolute top-[20%] left-[10%] w-[30%] h-[40%] bg-deep-blue/5 rounded-full blur-[80px]" />
          </div>

          <div className="container mx-auto px-4 md:px-6 relative">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6 md:space-y-8 max-w-2xl animate-in fade-in slide-in-from-left duration-1000 ease-out">
                {/* Badge */}
                <div className="flex flex-col gap-3 md:gap-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-deep-blue/5 border border-deep-blue/10 text-deep-blue font-medium text-xs md:text-sm w-fit">
                    <ShieldCheck className="w-3.5 h-3.5 md:w-4 h-4 text-gold" />
                    <span>100% Original com Nota Fiscal</span>
                  </div>
                  <p className="text-gold font-bold tracking-[0.15em] md:tracking-[0.2em] uppercase text-[10px] md:text-xs">Referência nacional em produtos premium de esportes de raquete</p>
                </div>

                {/* Title */}
                <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold text-deep-blue leading-[1.1] tracking-tight">
                  Eleve seu jogo com <span className="text-gold italic">Elite Performance</span> e Confiança Absoluta.
                </h1>

                {/* Subtitle */}
                <p className="text-base md:text-xl text-muted-foreground leading-relaxed">
                  Cansado de atendimento genérico? Na <span className="text-deep-blue font-semibold">Esporteland</span>, você conta com quem <span className="text-deep-blue italic font-bold">vive o jogo</span>. Curadoria técnica de atletas para atletas e a segurança absoluta do destaque nacional em equipamentos esportivos.
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
                  <Button asChild size="lg" className="bg-deep-blue hover:bg-deep-blue/95 text-white h-14 md:h-16 px-8 text-lg rounded-full w-full sm:w-auto shadow-xl shadow-deep-blue/20 group">
                    <a href="https://www.esporteland.com.br" target="_blank" rel="noopener noreferrer">
                      Explorar Loja Oficial
                      <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                    </a>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="border-deep-blue/20 text-deep-blue h-14 md:h-16 px-8 text-lg rounded-full w-full sm:w-auto hover:bg-deep-blue/5">
                    <a href="https://wa.me/5548991287760" target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="w-5 h-5 mr-2" />
                      Consultoria WhatsApp
                    </a>
                  </Button>
                </div>

                {/* Trust Elements */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 pt-6 border-t border-border">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-xl md:text-2xl font-bold text-deep-blue">60.000+</span>
                    <span className="text-[10px] md:text-sm text-muted-foreground uppercase tracking-wider font-semibold">Vendas Concluídas</span>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-xl md:text-2xl font-bold text-deep-blue italic">Platinum</span>
                    <span className="text-[10px] md:text-sm text-muted-foreground uppercase tracking-wider font-semibold">Mercado Líder</span>
                  </div>
                  <div className="flex flex-col gap-0.5 col-span-2 md:col-span-1 pt-2 md:pt-0">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 md:w-4 h-4 text-gold" />
                      <span className="text-sm md:text-base font-bold text-deep-blue font-heading">Florianópolis / SC</span>
                    </div>
                    <span className="text-[10px] md:text-sm text-muted-foreground uppercase tracking-wider font-semibold">Nossa Loja Física</span>
                  </div>
                </div>
              </div>

              {/* Hero Image / Visual Element */}
              <div className="relative animate-in fade-in zoom-in duration-1000 delay-200 mt-8 lg:mt-0">
                <div className="relative z-10 rounded-[2rem] overflow-hidden shadow-2xl shadow-deep-blue/20 border-4 border-white aspect-square md:aspect-[4/5] lg:aspect-auto lg:h-[600px] w-full bg-muted">
                  <div className="absolute inset-0 bg-gradient-to-br from-deep-blue/40 to-transparent mix-blend-multiply z-10" />
                  <img 
                    src="https://images.unsplash.com/photo-1617083277662-7f7220042784?q=80&w=2070&auto=format&fit=crop" 
                    alt="Equipamentos de Beach Tennis Premium"
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Floating UI Elements */}
                  <div className="absolute top-4 left-4 md:top-8 md:left-8 z-20 bg-white/90 backdrop-blur-sm p-3 md:p-4 rounded-xl md:rounded-2xl shadow-lg border border-white/50 animate-bounce-slow">
                    <div className="flex items-center gap-2 md:gap-3">
                      <div className="w-8 h-8 md:w-10 md:h-10 bg-gold rounded-full flex items-center justify-center">
                        <Award className="w-4 h-4 md:w-6 md:h-6 text-white" />
                      </div>
                      <div>
                        <p className="text-[10px] md:text-xs font-bold text-deep-blue uppercase tracking-tighter">Qualidade Elite</p>
                        <p className="text-[8px] md:text-[10px] text-muted-foreground">Produtos Certificados</p>
                      </div>
                    </div>
                  </div>

                  <div className="absolute bottom-4 right-4 md:bottom-8 md:right-8 z-20 bg-deep-blue p-3 md:p-4 rounded-xl md:rounded-2xl shadow-xl border border-white/10">
                    <div className="flex items-center gap-2 md:gap-3">
                      <div className="w-8 h-8 md:w-10 md:h-10 bg-white/10 rounded-full flex items-center justify-center">
                        <ShoppingBag className="w-4 h-4 md:w-6 md:h-6 text-gold" />
                      </div>
                      <div>
                        <p className="text-[10px] md:text-xs font-bold text-white uppercase tracking-tighter">Entrega Expressa</p>
                        <p className="text-[8px] md:text-[10px] text-white/60">Todo o Brasil</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Decorative Shapes */}
                <div className="absolute -top-6 -right-6 md:-top-12 md:-right-12 w-32 h-32 md:w-64 md:h-64 bg-gold/10 rounded-full blur-2xl md:blur-3xl -z-10 animate-pulse" />
                <div className="absolute -bottom-6 -left-6 md:-bottom-12 md:-left-12 w-32 h-32 md:w-64 md:h-64 bg-deep-blue/10 rounded-full blur-2xl md:blur-3xl -z-10 animate-pulse" />
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Strip */}
        <div className="bg-deep-blue py-8 md:py-10">
           <div className="container mx-auto px-4 md:px-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
                 {[
                   { icon: ShieldCheck, title: "Autenticidade", desc: "100% Original" },
                   { icon: Zap, title: "Suporte", desc: "Especialistas" },
                   { icon: Award, title: "Garantia", desc: "Oficial Marcas" },
                   { icon: CheckCircle2, title: "Nota Fiscal", desc: "100% Transparente" }
                 ].map((item, i) => (
                   <div key={i} className="flex items-center gap-3 md:gap-4 group">
                      <div className="w-10 h-10 md:w-12 md:h-12 bg-white/5 rounded-lg md:rounded-xl flex items-center justify-center group-hover:bg-gold/20 transition-colors shrink-0">
                        <item.icon className="w-5 h-5 md:w-6 md:h-6 text-gold" />
                      </div>
                      <div>
                        <h3 className="text-white font-bold text-xs md:text-base">{item.title}</h3>
                        <p className="text-white/60 text-[10px] md:text-sm">{item.desc}</p>
                      </div>
                   </div>
                 ))}
              </div>
           </div>
        </div>

        {/* Quem Somos Section */}
        <section id="quem-somos" className="py-16 md:py-24 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center">
              <div className="relative order-2 lg:order-1 mt-8 lg:mt-0">
                <div className="grid grid-cols-2 gap-3 md:gap-4">
                  <div className="space-y-3 md:space-y-4">
                    <img src="https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=1974&auto=format&fit=crop" alt="Especialista 1" className="rounded-2xl h-48 md:h-64 w-full object-cover shadow-lg" />
                    <img src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=2070&auto=format&fit=crop" alt="Especialista 2" className="rounded-2xl h-56 md:h-80 w-full object-cover shadow-lg" />
                  </div>
                  <div className="space-y-3 md:space-y-4 pt-8 md:pt-12">
                    <img src="https://images.unsplash.com/photo-1599058917233-35836f3b2024?q=80&w=2070&auto=format&fit=crop" alt="Especialista 3" className="rounded-2xl h-56 md:h-80 w-full object-cover shadow-lg" />
                    <img src="https://images.unsplash.com/photo-1574680096145-d05b474e2158?q=80&w=2069&auto=format&fit=crop" alt="Loja Física" className="rounded-2xl h-48 md:h-64 w-full object-cover shadow-lg" />
                  </div>
                </div>
                {/* Authority Badge */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white p-4 md:p-8 rounded-2xl md:rounded-3xl shadow-2xl border border-gold/20 text-center space-y-1 md:space-y-2 min-w-[140px] md:min-w-[200px] z-20">
                   <span className="text-2xl md:text-4xl font-black text-deep-blue block">60k+</span>
                   <span className="text-[8px] md:text-sm font-bold text-muted-foreground uppercase tracking-widest">Vendas Concluídas</span>
                   <div className="pt-2 md:pt-4 flex justify-center">
                      <div className="bg-gold/10 text-gold px-2 md:px-4 py-0.5 md:py-1 rounded-full text-[8px] md:text-xs font-bold border border-gold/20">
                        MERCADO LÍDER PLATINUM
                      </div>
                   </div>
                </div>
              </div>

              <div className="space-y-6 md:space-y-8 order-1 lg:order-2">
                <div className="space-y-4">
                  <div className="space-y-1">
                    <h2 className="text-gold font-bold tracking-widest uppercase text-xs md:text-sm">Nossa Autoridade</h2>
                    <p className="text-deep-blue/60 font-semibold text-[10px] md:text-xs uppercase tracking-wider">Referência nacional em produtos premium de esportes de raquete</p>
                  </div>
                  <h3 className="text-3xl md:text-5xl font-heading font-bold text-deep-blue">Jogamos o que Vendemos. Autoridade Técnica e Prática Real.</h3>
                  <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                    Na Esporteland, não somos apenas vendedores. Além de vendermos, jogamos todos os esportes — conhecemos na prática cada equipamento que oferecemos. Nossa equipe vivencia o Beach Tennis, Padel, Pickleball e Tênis diariamente, garantindo uma curadoria técnica baseada em experiência real.
                  </p>
                  <div className="flex items-center gap-2 py-2 px-4 rounded-xl bg-deep-blue/5 border border-deep-blue/10 w-fit">
                    <Clock className="w-4 h-4 text-gold" />
                    <span className="text-xs md:text-sm font-bold text-deep-blue">Seg-Sex: 09h-12h | 13:30h-17:30h</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                  {[
                    { role: "Karine", desc: "Educação Física, Professora de Beach Tennis." },
                    { role: "Larissa", desc: "Fisioterapia, jogadora de Padel e Pickleball." },
                    { role: "Rodolfo", desc: "Professor Pickleball, jogador amador de Padel, Tênis, BT e Pickleball." },
                    { role: "Excelência", desc: "Destaque nacional em atendimento e qualidade em equipamentos esportivos." }
                  ].map((item, i) => (
                    <div key={i} className="flex gap-3 md:gap-4 p-3 md:p-0 rounded-xl bg-muted/30 md:bg-transparent">
                      <div className="mt-1">
                        <CheckCircle2 className="w-4 h-4 md:w-5 md:h-5 text-gold" />
                      </div>
                      <div>
                        <h4 className="font-bold text-deep-blue text-sm md:text-base">{item.role}</h4>
                        <p className="text-xs md:text-sm text-muted-foreground">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-6">
                  <div className="flex items-center gap-6 p-6 rounded-2xl bg-deep-blue/5 border border-deep-blue/10">
                     <div className="flex -space-x-3">
                        {[1,2,3,4].map(i => (
                          <div key={i} className="w-12 h-12 rounded-full border-2 border-white bg-muted overflow-hidden">
                            <img src={`https://i.pravatar.cc/150?u=${i+10}`} alt="User" />
                          </div>
                        ))}
                     </div>
                     <div>
                        <p className="text-sm font-bold text-deep-blue">Junte-se a milhares de atletas</p>
                        <p className="text-xs text-muted-foreground">Que confiam na nossa consultoria técnica.</p>
                     </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Problemas que Você Não Terá */}
        <section className="py-16 md:py-24 bg-deep-blue text-white overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
             <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] border border-white rounded-full" />
             <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] border border-gold rounded-full" />
          </div>

          <div className="container mx-auto px-4 md:px-6 relative">
            <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16 space-y-4">
              <h2 className="text-gold font-bold tracking-widest uppercase text-xs md:text-sm">Tranquilidade Total</h2>
              <h3 className="text-3xl md:text-5xl font-heading font-bold leading-tight">Problemas que você <span className="text-gold">nunca</span> enfrentará conosco.</h3>
              <p className="text-white/60 text-base md:text-lg leading-relaxed">Deixamos o caos do mercado genérico para trás para oferecer uma experiência de compra segura e profissional.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {[
                { 
                  title: "Autenticidade Garantida", 
                  desc: "Risco zero de falsificações. Todos os nossos produtos possuem selo de originalidade e procedência comprovada.",
                  icon: ShieldCheck
                },
                { 
                  title: "Suporte Especializado", 
                  desc: "Dúvidas sobre qual raquete escolher? Nossa equipe técnica está pronta para orientar sua melhor escolha.",
                  icon: Zap
                },
                { 
                  title: "Garantia Oficial", 
                  desc: "Nada de 'garantias de boca'. Você tem a proteção oficial das marcas e suporte direto com os fabricantes.",
                  icon: Award
                },
                { 
                  title: "Nota Fiscal 100%", 
                  desc: "Transparência total em cada transação. Emitimos NF-e para todos os produtos, garantindo seus direitos.",
                  icon: CheckCircle2
                },
                { 
                  title: "Transparência Total", 
                  desc: "Sem letras miúdas. Prazos reais, estoque físico e comunicação clara em todas as etapas do pedido.",
                  icon: ShoppingBag
                },
                { 
                  title: "Segurança de Loja Física", 
                  desc: "Não somos apenas um site. Temos endereço físico em Florianópolis, proporcionando segurança adicional.",
                  icon: MapPin
                }
              ].map((item, i) => (
                <div key={i} className="group bg-white/5 border border-white/10 p-6 md:p-8 rounded-[2rem] hover:bg-white/10 hover:border-gold/30 transition-all duration-300">
                  <div className="w-12 h-12 md:w-14 md:h-14 bg-gold/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <item.icon className="w-6 h-6 md:w-8 md:h-8 text-gold" />
                  </div>
                  <h4 className="text-lg md:text-xl font-bold mb-3">{item.title}</h4>
                  <p className="text-white/50 leading-relaxed text-sm">{item.desc}</p>
                </div>
              ))}
            </div>

            {/* Contrast Visual */}
            <div className="mt-16 md:mt-20 p-6 md:p-12 rounded-[2rem] md:rounded-[2.5rem] bg-gradient-to-br from-white/10 to-transparent border border-white/10">
               <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-12 items-start">
                  <div className="space-y-6">
                     <div className="inline-flex items-center gap-2 text-red-400 font-bold uppercase text-[10px] md:text-xs tracking-widest bg-red-400/10 px-3 py-1 rounded-full">
                        O Mercado Comum
                     </div>
                     <h4 className="text-2xl md:text-3xl font-heading font-bold italic leading-tight">O Stress de não saber o que está comprando.</h4>
                     <ul className="space-y-4">
                        {['Falsificações idênticas às originais', 'Vendedores que desaparecem após a venda', 'Falta de conhecimento técnico sobre o esporte', 'Garantias que nunca são cumpridas'].map((text, i) => (
                           <li key={i} className="flex items-start gap-3 text-white/60">
                              <X className="w-4 h-4 md:w-5 md:h-5 text-red-500 shrink-0 mt-0.5" />
                              <span className="text-sm md:text-base leading-snug">{text}</span>
                           </li>
                        ))}
                     </ul>
                  </div>
                  <div className="space-y-6 border-t lg:border-t-0 lg:border-l border-white/10 pt-10 lg:pt-0 lg:pl-12">
                     <div className="inline-flex items-center gap-2 text-gold font-bold uppercase text-[10px] md:text-xs tracking-widest bg-gold/10 px-3 py-1 rounded-full">
                        O Padrão Esporteland
                     </div>
                     <h4 className="text-2xl md:text-3xl font-heading font-bold leading-tight">A tranquilidade de ser um cliente Elite.</h4>
                     <ul className="space-y-4">
                        {['Certificado de autenticidade em cada compra', 'Acompanhamento técnico de quem joga', 'Processo de garantia ágil e humanizado', 'Produtos testados e aprovados pela nossa equipe de atletas'].map((text, i) => (
                           <li key={i} className="flex items-start gap-3 text-gold">
                              <CheckCircle2 className="w-4 h-4 md:w-5 md:h-5 text-gold shrink-0 mt-0.5" />
                              <span className="text-white text-sm md:text-base leading-snug">{text}</span>
                           </li>
                        ))}
                     </ul>
                  </div>
               </div>
            </div>
          </div>
        </section>

        {/* Segurança e Origem */}
        <section id="seguranca" className="py-16 md:py-24 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-16 gap-6 md:gap-8">
               <div className="max-w-2xl space-y-4">
                  <h2 className="text-gold font-bold tracking-widest uppercase text-xs md:text-sm">Qualidade Sem Compromisso</h2>
                  <h3 className="text-3xl md:text-5xl font-heading font-bold text-deep-blue leading-tight">A Ciência por trás do Equipamento Original.</h3>
                  <p className="text-base md:text-lg text-muted-foreground leading-relaxed">O barato pode custar sua performance e sua saúde. Entenda por que a autenticidade é inegociável na Esporteland.</p>
               </div>
               <div className="flex flex-wrap gap-2">
                  <div className="px-3 py-1.5 rounded-full border border-deep-blue text-deep-blue font-bold text-[10px] uppercase tracking-tighter bg-deep-blue/5">Beach Tennis</div>
                  <div className="px-3 py-1.5 rounded-full border border-border text-muted-foreground font-bold text-[10px] uppercase tracking-tighter">Padel</div>
                  <div className="px-3 py-1.5 rounded-full border border-border text-muted-foreground font-bold text-[10px] uppercase tracking-tighter">Pickleball</div>
                  <div className="px-3 py-1.5 rounded-full border border-border text-muted-foreground font-bold text-[10px] uppercase tracking-tighter">Tênis</div>
               </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
              <div className="lg:col-span-2 relative group overflow-hidden rounded-[2rem] md:rounded-[2.5rem]">
                <div className="absolute inset-0 bg-gradient-to-t from-deep-blue/90 via-deep-blue/20 to-transparent z-10" />
                <img 
                  src="https://images.unsplash.com/photo-1626224580194-860c36f67554?q=80&w=2070&auto=format&fit=crop" 
                  alt="Performance Gear" 
                  className="w-full h-[400px] md:h-[500px] object-cover transition-transform duration-700 group-hover:scale-105" 
                />
                <div className="absolute bottom-6 left-6 z-20 right-6 md:bottom-10 md:left-10 md:right-10">
                   <div className="bg-gold text-white px-3 py-0.5 rounded-full text-[10px] font-bold w-fit mb-3">CERTIFICAÇÃO DE ORIGEM</div>
                   <h4 className="text-2xl md:text-3xl font-heading font-bold text-white mb-2">Por que fugir de falsificações?</h4>
                   <p className="text-white/80 text-sm md:text-base max-w-xl leading-relaxed">Produtos não originais possuem distribuição de peso irregular e materiais que causam vibrações excessivas, podendo levar a lesões sérias.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 md:gap-6">
                {[
                  { 
                    title: "Riscos Biomecânicos", 
                    desc: "Equipamentos falsos não respeitam a ergonomia necessária, aumentando o impacto nas articulações.",
                    icon: "🦴"
                  },
                  { 
                    title: "Queda de Performance", 
                    desc: "A falta de tecnologia nos materiais resulta em perda de potência e controle em cada golpe.",
                    icon: "📉"
                  },
                  { 
                    title: "Perda de Investimento", 
                    desc: "Falsificações quebram com facilidade e não possuem garantia, fazendo seu dinheiro ser desperdiçado.",
                    icon: "💸"
                  }
                ].map((risk, i) => (
                  <div key={i} className="p-5 md:p-6 rounded-2xl bg-deep-blue/5 border border-deep-blue/10 hover:shadow-xl transition-shadow">
                    <div className="text-2xl md:text-3xl mb-3 md:mb-4">{risk.icon}</div>
                    <h4 className="text-lg md:text-xl font-bold text-deep-blue mb-2">{risk.title}</h4>
                    <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">{risk.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-12 md:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
               {[
                 { name: "Beach Tennis", img: "https://images.unsplash.com/photo-1616641150493-27050a41d7f6?q=80&w=2070&auto=format&fit=crop" },
                 { name: "Padel", img: "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?q=80&w=2070&auto=format&fit=crop" },
                 { name: "Pickleball", img: "https://images.unsplash.com/photo-1629831773099-6e3a6ed58731?q=80&w=2070&auto=format&fit=crop" },
                 { name: "Tênis", img: "https://images.unsplash.com/photo-1595435064214-07d178923270?q=80&w=1935&auto=format&fit=crop" }
               ].map((sport, i) => (
                 <div key={i} className="group relative aspect-square overflow-hidden rounded-2xl md:rounded-3xl">
                    <img src={sport.img} alt={sport.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                    <div className="absolute inset-0 flex items-center justify-center">
                       <span className="text-white font-heading font-bold text-lg md:text-2xl">{sport.name}</span>
                    </div>
                 </div>
               ))}
            </div>
          </div>
        </section>

        {/* Social Proof / Avaliações */}
        <section className="py-16 md:py-24 bg-deep-blue/5">
          <div className="container mx-auto px-4 md:px-6">
             <div className="text-center mb-12 md:mb-16 space-y-4">
                <div className="flex items-center justify-center gap-1 mb-2 md:mb-4">
                   {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 md:w-5 md:h-5 fill-gold text-gold" />)}
                </div>
                <h3 className="text-3xl md:text-5xl font-heading font-bold text-deep-blue leading-tight">Reputação que Inspira Confiança.</h3>
                <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">Veja o que dizem os atletas que escolheram a Esporteland para elevar seu nível de jogo.</p>
                <div className="pt-2 md:pt-4">
                   <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-border">
                      <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_Logo.svg" alt="Google" className="w-6 md:w-8" />
                      <span className="text-[10px] md:text-sm font-bold text-deep-blue uppercase tracking-tight">5.0/5 estrelas nas avaliações</span>
                   </div>
                </div>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
               {[
                 {
                   name: "Ricardo Mendes",
                   role: "Atleta de Beach Tennis",
                   content: "O atendimento técnico foi o diferencial. Me ajudaram a escolher a raquete certa para o meu estilo de jogo e o produto chegou impecável, com nota e certificado.",
                   img: "https://i.pravatar.cc/150?u=1"
                 },
                 {
                   name: "Juliana Costa",
                   role: "Praticante de Padel",
                   content: "Comprei com receio de ser falso, mas ao chegar na loja física em Floripa vi que o negócio é sério. Produtos 100% originais e equipe super atenciosa.",
                   img: "https://i.pravatar.cc/150?u=2"
                 },
                 {
                   name: "Marcos Vinícius",
                   role: "Professor de Tênis",
                   content: "Indico para todos os meus alunos. A Esporteland é a única que confio de olhos fechados pela transparência e qualidade dos equipamentos de elite.",
                   img: "https://i.pravatar.cc/150?u=3"
                 }
               ].map((testimony, i) => (
                 <div key={i} className="bg-white p-6 md:p-8 rounded-[2rem] shadow-xl shadow-deep-blue/5 border border-border flex flex-col justify-between hover:translate-y-[-4px] transition-transform">
                    <div className="space-y-4">
                       <div className="flex gap-1">
                          {[1,2,3,4,5].map(j => <Star key={j} className="w-3 h-3 md:w-4 md:h-4 fill-gold text-gold" />)}
                       </div>
                       <p className="text-sm md:text-base text-muted-foreground italic leading-relaxed">"{testimony.content}"</p>
                    </div>
                    <div className="flex items-center gap-3 md:gap-4 mt-6 md:mt-8">
                       <img src={testimony.img} alt={testimony.name} className="w-10 h-10 md:w-12 md:h-12 rounded-full object-cover shadow-sm border border-gold/20" />
                       <div>
                          <h4 className="font-bold text-deep-blue text-sm md:text-base">{testimony.name}</h4>
                          <p className="text-[10px] md:text-xs text-muted-foreground">{testimony.role}</p>
                       </div>
                    </div>
                 </div>
               ))}
             </div>
          </div>
        </section>
        {/* Para Quem É a Esporteland */}
        <section className="py-16 md:py-24 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16 space-y-4">
              <h2 className="text-gold font-bold tracking-widest uppercase text-xs md:text-sm">Curadoria Sob Medida</h2>
              <h3 className="text-3xl md:text-5xl font-heading font-bold text-deep-blue leading-tight">Feito para quem não aceita o comum.</h3>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed">Identificamos seu perfil para entregar o equipamento que vai transformar seu jogo.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
              {[
                {
                  title: "Iniciantes Visionários",
                  desc: "Para quem quer começar no esporte com o pé direito, evitando equipamentos inadequados que podem frustrar o aprendizado.",
                  benefit: "Consultoria técnica para primeira compra.",
                  icon: "🌱"
                },
                {
                  title: "Focados em Evolução",
                  desc: "Intermediários que sentem que o equipamento atual está limitando seu progresso técnico em quadra.",
                  benefit: "Upgrade estratégico de performance.",
                  icon: "📈"
                },
                {
                  title: "Atletas de Elite",
                  desc: "Jogadores de alta performance que exigem o máximo de precisão, potência e durabilidade em cada golpe.",
                  benefit: "Acesso às edições limitadas e pro-stock.",
                  icon: "🏆"
                },
                {
                  title: "Conscientes da Saúde",
                  desc: "Pessoas que priorizam a biomecânica correta para evitar lesões e garantir longevidade na prática esportiva.",
                  benefit: "Equipamentos com absorção de impacto elite.",
                  icon: "🛡️"
                }
              ].map((persona, i) => (
                <div key={i} className="group p-6 md:p-8 rounded-[2rem] bg-background border border-border hover:border-gold hover:shadow-2xl hover:shadow-gold/10 transition-all duration-500 flex flex-col items-center text-center">
                  <div className="text-4xl md:text-5xl mb-4 md:mb-6 group-hover:scale-110 transition-transform duration-500">{persona.icon}</div>
                  <h4 className="text-lg md:text-xl font-bold text-deep-blue mb-3 md:mb-4">{persona.title}</h4>
                  <p className="text-xs md:text-sm text-muted-foreground leading-relaxed mb-6 flex-grow">{persona.desc}</p>
                  <div className="pt-4 md:pt-6 border-t border-border w-full">
                     <span className="text-[10px] font-bold text-gold uppercase tracking-widest">Diferencial Esporteland:</span>
                     <p className="text-[10px] md:text-xs font-semibold text-deep-blue mt-1">{persona.benefit}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <FAQ />
      </main>
      <Footer />

      <style>{`
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 4s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
