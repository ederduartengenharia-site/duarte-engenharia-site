"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import CTA from "@/components/home/CTA";

const faqs = [
  {
    q: "Quais serviços a Duarte Engenharia oferece?",
    a: "Atuamos em quatro grandes áreas: Engenharia e Projetos, Segurança do Trabalho, Tecnologia e Automação, e Soluções Digitais. Combinamos essas áreas para oferecer soluções completas e integradas para empresas de todos os segmentos.",
  },
  {
    q: "A empresa emite ART nos projetos de engenharia?",
    a: "Sim. Todos os projetos de engenharia são acompanhados de Anotação de Responsabilidade Técnica (ART) emitida junto ao CREA, garantindo total responsabilidade técnica e conformidade legal.",
  },
  {
    q: "O PGR é obrigatório para todas as empresas?",
    a: "Sim. O Programa de Gerenciamento de Riscos (PGR) é obrigatório para todas as empresas que possuam empregados registrados, conforme a NR-1. A Duarte Engenharia elabora o PGR personalizado para cada realidade de trabalho.",
  },
  {
    q: "Como funciona o desenvolvimento de sistemas?",
    a: "Iniciamos com um diagnóstico das suas necessidades, planejamos a solução ideal, desenvolvemos e testamos o sistema, e oferecemos suporte contínuo pós-entrega. Desenvolvemos sistemas web, aplicativos e automações com IA.",
  },
  {
    q: "É possível contratar apenas um serviço específico?",
    a: "Sim. Você pode contratar qualquer serviço isoladamente ou combinar soluções conforme sua necessidade. Somos flexíveis e adaptamos nosso atendimento ao que faz mais sentido para a sua empresa.",
  },
  {
    q: "Como solicito um orçamento?",
    a: "Você pode solicitar um orçamento diretamente pela página de Proposta, pelo formulário de Contato ou via WhatsApp. Respondemos em até 24 horas úteis com uma proposta personalizada.",
  },
  {
    q: "A Duarte Engenharia atende empresas de qual porte?",
    a: "Atendemos empresas de todos os portes: MEI, pequenas, médias e grandes empresas. Temos soluções escaláveis que se adaptam ao tamanho e orçamento de cada cliente.",
  },
  {
    q: "Vocês atendem fora da cidade/estado?",
    a: "Sim. Muitos dos nossos serviços são prestados de forma remota, como desenvolvimento de sistemas, automações, IA e documentações de segurança. Para projetos que exigem presença física, atendemos mediante análise.",
  },
];

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors"
      >
        <span className="font-heading font-semibold text-primary-800 pr-4">{q}</span>
        <ChevronDown
          size={20}
          className={`text-accent-500 shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <div className="px-5 pb-5 text-gray-600 text-sm leading-relaxed border-t border-gray-100 pt-4">
          {a}
        </div>
      )}
    </div>
  );
}

export default function FaqPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-primary-900 to-primary-700 text-white pt-32 pb-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <span className="text-accent-400 font-semibold text-sm uppercase tracking-widest">Dúvidas</span>
          <h1 className="text-4xl md:text-5xl font-heading font-black mt-2 mb-4">
            Perguntas Frequentes
          </h1>
          <p className="text-gray-300 text-lg max-w-xl mx-auto">
            Respondemos as dúvidas mais comuns sobre nossos serviços.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-3">
          {faqs.map((f) => (
            <FaqItem key={f.q} q={f.q} a={f.a} />
          ))}
        </div>
      </section>

      <CTA />
    </>
  );
}
