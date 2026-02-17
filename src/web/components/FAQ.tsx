import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface FAQItemProps {
  question: string;
  answer: string;
}

function FAQItem({ question, answer }: FAQItemProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-border last:border-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex items-center justify-between text-left group"
      >
        <span className="text-lg font-bold text-deep-blue group-hover:text-gold transition-colors">{question}</span>
        <ChevronDown className={cn("w-5 h-5 text-muted-foreground transition-transform duration-300", isOpen && "rotate-180")} />
      </button>
      <div className={cn("overflow-hidden transition-all duration-300 ease-in-out", isOpen ? "max-h-96 pb-6" : "max-h-0")}>
        <p className="text-muted-foreground leading-relaxed">
          {answer}
        </p>
      </div>
    </div>
  );
}

export function FAQ() {
  const faqs = [
    {
      question: "Como posso ter certeza de que os produtos são originais?",
      answer: "Todos os nossos produtos são adquiridos diretamente dos fabricantes oficiais ou distribuidores autorizados. Cada item acompanha nota fiscal, selo de autenticidade e garantia de fábrica. Além disso, somos Mercado Líder Platinum, uma certificação de confiança máxima."
    },
    {
      question: "Como funciona a garantia dos produtos?",
      answer: "A garantia é oficial da marca. Caso ocorra qualquer defeito de fabricação, nossa equipe técnica auxilia em todo o processo de acionamento junto ao fabricante. Como somos destaque nacional em atendimento e qualidade em equipamentos esportivos, garantimos um processo ágil e sem burocracias desnecessárias."
    },
    {
      question: "Vocês oferecem suporte para escolha do equipamento?",
      answer: "Sim! Nossa equipe é formada por quem realmente joga e vive o esporte: Educadores Físicos, Fisioterapeutas e Atletas de Beach Tennis, Padel, Tênis e Pickleball. Você pode entrar em contato via WhatsApp para uma consultoria técnica gratuita, baseada na prática real."
    },
    {
      question: "Onde fica a loja física da Esporteland?",
      answer: "Nossa loja sede está localizada em Florianópolis, Santa Catarina. Você é sempre bem-vindo para testar os equipamentos e conversar com nossos especialistas pessoalmente. O endereço completo está disponível no rodapé desta página."
    },
    {
      question: "Qual o prazo de entrega para compras online?",
      answer: "Trabalhamos com estoque físico próprio, o que nos permite despachar os pedidos em até 24 horas úteis. O prazo final depende da sua localização, mas oferecemos opções de entrega expressa para todo o Brasil."
    }
  ];

  return (
    <section id="faq" className="py-16 md:py-24 bg-deep-blue/5">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12 md:mb-16 space-y-4">
            <h2 className="text-gold font-bold tracking-widest uppercase text-xs md:text-sm">Dúvidas Frequentes</h2>
            <h3 className="text-3xl md:text-4xl font-heading font-bold text-deep-blue leading-tight">Transparência em cada detalhe.</h3>
          </div>
          <div className="bg-white rounded-[2rem] md:rounded-[2.5rem] p-6 md:p-12 shadow-xl shadow-deep-blue/5 border border-border">
            {faqs.map((faq, i) => (
              <FAQItem key={i} question={faq.question} answer={faq.answer} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
