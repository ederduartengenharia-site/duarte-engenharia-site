import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";

const areas = [
  { label: "Segurança do Trabalho", icon: "⛑️" },
  { label: "Projetos Técnicos",     icon: "🏗️" },
  { label: "Consultoria Empresarial", icon: "📋" },
  { label: "Automação e Dados",     icon: "⚙️" },
  { label: "Inteligência Artificial", icon: "🤖" },
];

const metrics = [
  { value: "10+",  label: "Anos de atuação" },
  { value: "100+", label: "Projetos entregues" },
  { value: "50+",  label: "Empresas atendidas" },
  { value: "4",    label: "Áreas de solução" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-dark-950">
      <div className="absolute inset-0 bg-grid opacity-100" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-dark-950/20 to-dark-950" />

      {/* Glows verdes */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-forest-500/8
                      rounded-full blur-[140px] translate-x-1/3 -translate-y-1/4" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-forest-400/6
                      rounded-full blur-[120px] -translate-x-1/4 translate-y-1/4" />

      <div className="absolute left-0 top-32 bottom-32 w-px
                      bg-gradient-to-b from-transparent via-forest-500/30 to-transparent
                      hidden xl:block ml-8" />

      <div className="relative container-xl pt-36 pb-16">
        <div className="max-w-3xl">

          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 text-forest-400 font-semibold
                          text-xs tracking-[0.15em] uppercase mb-6">
            <span className="block w-4 h-px bg-forest-500" />
            Engenharia · Segurança · Tecnologia · Dados · IA
          </div>

          {/* Headline */}
          <h1 className="font-heading font-black text-white leading-[1.06] tracking-tight mb-6">
            <span className="block text-4xl sm:text-5xl xl:text-[4.5rem]">
              Engenharia com
            </span>
            <span className="block text-4xl sm:text-5xl xl:text-[4.5rem]">
              <span className="text-gradient">Visão Tecnológica.</span>
            </span>
          </h1>

          {/* Subtítulo */}
          <p className="text-steel-400 text-lg md:text-xl leading-relaxed mb-8 max-w-2xl">
            A Duarte Engenharia integra engenharia, segurança do trabalho, dados,
            automação e inteligência artificial em soluções completas que aumentam
            produtividade, reduzem riscos e apoiam a tomada de decisão.
          </p>

          {/* Tags de área */}
          <div className="flex flex-wrap gap-2 mb-10">
            {areas.map((s) => (
              <span
                key={s.label}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-steel-300
                           border border-steel-600/50 rounded-full px-3 py-1.5 bg-white/[0.03]
                           hover:border-forest-500/50 hover:text-white transition-colors"
              >
                <span>{s.icon}</span>
                {s.label}
              </span>
            ))}
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-4 mb-16">
            <Link href="/proposta" className="btn btn-primary btn-lg font-bold shadow-glow-green">
              Solicitar Proposta
              <ArrowRight size={18} />
            </Link>
            <Link href="/servicos" className="btn btn-secondary btn-lg">
              Conhecer Soluções
              <ChevronRight size={18} />
            </Link>
          </div>

          {/* Prova social */}
          <div className="flex items-center gap-4">
            <div className="flex -space-x-2">
              {["🏭", "🌾", "🏢", "⚙️"].map((e, i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full bg-dark-800 border border-dark-600
                             flex items-center justify-center text-sm"
                >
                  {e}
                </div>
              ))}
            </div>
            <p className="text-steel-500 text-sm">
              <span className="text-white font-semibold">+50 empresas</span> confiam na Duarte Engenharia
            </p>
          </div>
        </div>
      </div>

      {/* Barra de métricas */}
      <div className="relative mt-auto border-t border-white/[0.06] bg-dark-900/50 backdrop-blur-sm">
        <div className="container-xl">
          <div className="grid grid-cols-2 md:grid-cols-4">
            {metrics.map((m, i) => (
              <div
                key={m.label}
                className={`py-6 px-6 md:px-8 text-center md:text-left
                  ${i < metrics.length - 1 ? "border-b md:border-b-0 md:border-r border-white/[0.06]" : ""}
                  ${i % 2 === 0 && i < metrics.length - 1 ? "border-r md:border-r-0 border-white/[0.06]" : ""}`}
              >
                <div className="font-heading font-black text-white text-3xl md:text-4xl tracking-tight">
                  {m.value}
                </div>
                <div className="text-steel-500 text-sm mt-1">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
