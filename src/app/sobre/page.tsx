import { Target, Eye, Heart } from "lucide-react";
import CTA from "@/components/home/CTA";

export const metadata = {
  title: "Sobre a Empresa",
  description: "Conheça a Duarte Engenharia — engenharia com visão tecnológica. Missão, visão, valores e o responsável técnico.",
};

const valores = [
  "Ética e transparência em tudo que fazemos",
  "Responsabilidade técnica e legal em cada projeto",
  "Inovação contínua como diferencial competitivo",
  "Comprometimento com resultados mensuráveis",
  "Respeito às pessoas e ao meio ambiente",
  "Atendimento personalizado e humanizado",
];

export default function SobrePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-dark-950 pt-36 pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-dark-950" />
        <div className="container-xl relative">
          <div className="max-w-3xl">
            <span className="eyebrow mb-4">Nossa história</span>
            <h1 className="font-heading font-black text-white text-display-md mb-4 leading-tight">
              Sobre a<br />
              <span className="text-gradient">Duarte Engenharia</span>
            </h1>
            <p className="text-steel-400 text-lg leading-relaxed max-w-2xl">
              Engenharia com visão tecnológica. Atuamos na integração entre engenharia,
              tecnologia e gestão empresarial, oferecendo soluções técnicas, digitais e
              estratégicas para empresas de diversos segmentos.
            </p>
          </div>
        </div>
      </section>

      {/* Metrics strip */}
      <div className="bg-dark-900 border-y border-white/[0.06]">
        <div className="container-xl">
          <div className="grid grid-cols-2 md:grid-cols-4">
            {[
              { v: "10+", l: "Anos de experiência" },
              { v: "100+", l: "Projetos entregues" },
              { v: "50+",  l: "Empresas atendidas" },
              { v: "4",    l: "Áreas de solução" },
            ].map((s, i) => (
              <div key={s.l} className={`py-7 px-8 text-center ${i < 3 ? "border-r border-white/[0.06]" : ""}`}>
                <div className="font-heading font-black text-white text-3xl">{s.v}</div>
                <div className="text-steel-500 text-xs mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* História */}
      <section className="section bg-white">
        <div className="container-xl grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="eyebrow mb-4">Propósito e atuação</span>
            <h2 className="font-heading font-black text-dark-900 text-display-sm mb-6">
              Engenharia com <span className="text-gradient">visão tecnológica</span>
            </h2>
            <div className="space-y-4 text-steel-600 leading-relaxed text-sm">
              <p>
                A Duarte Engenharia atua na integração entre engenharia, tecnologia e gestão
                empresarial, oferecendo soluções técnicas, digitais e estratégicas para empresas
                de diversos segmentos.
              </p>
              <p>
                Com experiência em segurança do trabalho, planejamento, consultoria, sistemas,
                automação, indicadores e inteligência artificial, desenvolvemos soluções que
                aumentam produtividade, reduzem riscos e apoiam a tomada de decisão.
              </p>
              <p>
                Nosso compromisso é entregar resultados através da combinação entre conhecimento
                técnico, inovação e aplicação prática — com responsabilidade técnica registrada
                no CREA em cada entrega.
              </p>
            </div>
          </div>
          <div className="rounded-2xl bg-dark-950 border border-white/[0.06] p-8 space-y-4">
            {[
              { emoji: "⛑️", t: "Segurança do Trabalho com ART",    d: "PGR, LTCAT, PCMSO, Laudos e toda a documentação de SST elaborada por engenheiro habilitado." },
              { emoji: "🏗️", t: "Engenharia e Consultoria Técnica",  d: "Projetos, planejamento de obras, gestão de contratos e soluções técnicas personalizadas." },
              { emoji: "📊", t: "Dados, Automação e IA",             d: "Dashboards, Power BI, automações, Excel VBA e inteligência artificial aplicada à operação." },
              { emoji: "💼", t: "Soluções Empresariais Digitais",    d: "Sites, produtos digitais, treinamentos e ferramentas para posicionamento e crescimento." },
            ].map((item) => (
              <div key={item.t} className="flex items-start gap-4 p-4 rounded-xl bg-white/[0.04] border border-white/[0.06]">
                <span className="text-2xl shrink-0">{item.emoji}</span>
                <div>
                  <h3 className="text-white font-semibold text-sm mb-0.5">{item.t}</h3>
                  <p className="text-steel-500 text-xs leading-relaxed">{item.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MVV */}
      <section className="section bg-steel-50">
        <div className="container-xl">
          <div className="text-center mb-14">
            <span className="eyebrow mb-3 justify-center">Propósito</span>
            <h2 className="font-heading font-black text-dark-900 text-display-sm">
              Missão, Visão e Valores
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
            {[
              {
                icon: Target,
                color: "bg-forest-500",
                title: "Missão",
                text: "Integrar engenharia, segurança do trabalho, dados e tecnologia em soluções completas que geram resultados reais, mensuráveis e duradouros para nossos clientes.",
              },
              {
                icon: Eye,
                color: "bg-forest-500",
                title: "Visão",
                text: "Ser reconhecida como referência em engenharia com visão tecnológica, liderando a integração entre segurança, projetos, dados e inteligência artificial no setor.",
              },
              {
                icon: Heart,
                color: "bg-steel-600",
                title: "Valores",
                text: "Ética, responsabilidade técnica, inovação contínua, comprometimento com resultados e respeito às pessoas e ao meio ambiente em cada entrega.",
              },
            ].map((item) => (
              <div key={item.title} className="card border-steel-100 text-center hover:border-forest-100 hover:-translate-y-1">
                <div className={`w-12 h-12 ${item.color} rounded-xl flex items-center justify-center mx-auto mb-5`}>
                  <item.icon size={24} className="text-white" />
                </div>
                <h3 className="font-heading font-bold text-dark-900 text-xl mb-3">{item.title}</h3>
                <p className="text-steel-500 text-sm leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl border border-steel-100 p-8">
            <h3 className="font-heading font-bold text-dark-900 text-lg mb-6">Nossos valores em prática</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {valores.map((v) => (
                <div key={v} className="flex items-center gap-3 text-sm text-steel-600">
                  <span className="w-1.5 h-1.5 rounded-full bg-forest-500 shrink-0" />
                  {v}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Responsável técnico */}
      <section className="section bg-white">
        <div className="container-xl max-w-3xl mx-auto text-center">
          <span className="eyebrow mb-4 justify-center">Responsabilidade técnica</span>
          <h2 className="font-heading font-black text-dark-900 text-display-sm mb-12">
            Responsável Técnico
          </h2>
          <div className="card border-steel-100 text-left flex flex-col md:flex-row gap-8 items-start">
            <div className="w-20 h-20 rounded-2xl bg-dark-900 flex items-center justify-center text-3xl shrink-0">
              👷
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                <div>
                  <h3 className="font-heading font-black text-dark-900 text-2xl">Eng. Eder Duarte</h3>
                  <p className="text-forest-500 font-semibold text-sm mt-0.5">
                    Engenheiro de Segurança do Trabalho · Engenheiro de Produção
                  </p>
                </div>
                <div className="flex gap-2 flex-wrap">
                  {["CREA", "10+ anos", "SST · Projetos · IA"].map((b) => (
                    <span key={b} className="text-xs font-semibold bg-forest-50 text-dark-700 border border-forest-100 px-3 py-1 rounded-full">
                      {b}
                    </span>
                  ))}
                </div>
              </div>
              <p className="text-steel-500 text-sm leading-relaxed mb-3">
                Profissional com formação em engenharia de produção e especialização em
                engenharia de segurança do trabalho. Com mais de 10 anos de experiência
                prática em segurança do trabalho, projetos e gestão industrial.
              </p>
              <p className="text-steel-500 text-sm leading-relaxed">
                Expandiu sua atuação para consultoria empresarial, desenvolvimento de sistemas,
                automações, análise de dados com Power BI e aplicação de inteligência artificial
                em processos de engenharia — integrando conhecimento técnico e visão tecnológica
                em soluções completas para empresas.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
