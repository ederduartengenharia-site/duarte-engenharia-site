import Link from "next/link";
import { ArrowRight, Award } from "lucide-react";

const formacoes = [
  { label: "Engenheiro de Segurança do Trabalho", icon: "⛑️" },
  { label: "Engenheiro de Produção",              icon: "⚙️" },
  { label: "Especialista em Automação e IA",      icon: "🤖" },
];

const competencias = [
  "PGR · LTCAT · Laudos Técnicos",
  "Projetos de Engenharia com ART",
  "Gestão e Planejamento de Obras",
  "Sistemas de Gestão empresarial",
  "Automação de processos",
  "Soluções digitais corporativas",
];

export default function ResponsavelTecnico() {
  return (
    <section className="section bg-dark-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(11,94,46,0.06)_0%,transparent_50%,rgba(19,78,35,0.04)_100%)]" />

      <div className="container-xl relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Card institucional */}
          <div className="relative">
            <div className="bg-dark-800/80 backdrop-blur-sm rounded-3xl border border-white/[0.07] p-8">
              {/* Badge CREA */}
              <div className="inline-flex items-center gap-2 bg-forest-600/15 border border-forest-600/25
                              rounded-full px-4 py-1.5 mb-6">
                <Award size={14} className="text-forest-400" />
                <span className="text-forest-300 text-xs font-bold tracking-wider">Registro CREA</span>
              </div>

              {/* Avatar */}
              <div className="w-20 h-20 rounded-2xl bg-dark-700 border border-white/10
                              flex items-center justify-center text-4xl mb-5">
                👷
              </div>

              <h3 className="font-heading font-black text-white text-2xl mb-1">
                Eng. Eder Duarte
              </h3>

              {/* Formações */}
              <div className="space-y-2 mt-4 mb-6">
                {formacoes.map((f) => (
                  <div key={f.label} className="flex items-center gap-2.5">
                    <span className="text-base">{f.icon}</span>
                    <span className="text-steel-300 text-sm">{f.label}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-white/[0.07] pt-5">
                <p className="text-xs font-bold uppercase tracking-widest text-steel-500 mb-3">
                  Áreas de competência
                </p>
                <div className="flex flex-wrap gap-2">
                  {competencias.map((c) => (
                    <span
                      key={c}
                      className="text-[11px] font-medium text-steel-300
                                 bg-white/[0.05] border border-white/[0.07]
                                 rounded-lg px-2.5 py-1"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Detalhe de glow verde */}
            <div className="absolute -bottom-4 -right-4 w-40 h-40 bg-forest-600/8 rounded-full blur-3xl" />
          </div>

          {/* Texto institucional */}
          <div>
            <span className="eyebrow mb-4">Responsável Técnico</span>
            <h2 className="font-heading font-black text-white text-display-sm mb-5 leading-tight">
              Experiência técnica <br />
              <span className="text-gradient">que você pode confiar</span>
            </h2>

            <div className="space-y-4 text-steel-400 text-sm leading-relaxed mb-8">
              <p>
                Com mais de 10 anos de atuação em engenharia e segurança do trabalho,
                o Eng. Eder Duarte construiu um histórico sólido em projetos industriais,
                gestão de obras e elaboração de documentação técnica de SST para empresas
                de diferentes segmentos.
              </p>
              <p>
                A formação dupla em Engenharia de Segurança do Trabalho e Engenharia de
                Produção permite uma visão integrada dos processos produtivos e dos riscos
                ocupacionais — combinação rara e extremamente valiosa para as empresas atendidas.
              </p>
              <p>
                Ao longo da trajetória, incorporou o uso de tecnologia e inteligência artificial
                como ferramentas para entregar soluções mais ágeis, precisas e orientadas a
                resultado — sem abrir mão do rigor técnico.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-8">
              {[
                { v: "10+", l: "Anos de experiência" },
                { v: "100+", l: "Projetos entregues" },
                { v: "2",    l: "Formações em engenharia" },
              ].map((s) => (
                <div
                  key={s.l}
                  className="text-center bg-white/[0.04] rounded-xl py-4 border border-white/[0.06]"
                >
                  <div className="font-heading font-black text-white text-2xl">{s.v}</div>
                  <div className="text-steel-500 text-xs mt-1 leading-tight">{s.l}</div>
                </div>
              ))}
            </div>

            <Link href="/sobre" className="btn btn-secondary btn-lg">
              Conhecer a empresa <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
