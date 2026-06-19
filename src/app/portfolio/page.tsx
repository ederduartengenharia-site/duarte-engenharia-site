import CTA from "@/components/home/CTA";

export const metadata = {
  title: "Portfólio",
  description: "Cases e projetos realizados pela Duarte Engenharia.",
};

const projetos = [
  {
    num: "01",
    cat: "Segurança do Trabalho",
    catColor: "text-forest-400 bg-forest-500/10 border-forest-500/20",
    emoji: "📋",
    title: "PGR para Indústria Metalúrgica",
    desc: "Elaboração do Programa de Gerenciamento de Riscos completo para empresa com 45 funcionários, incluindo mapeamento de perigos, análise de riscos e plano de ação.",
    resultado: "Aprovação integral na fiscalização do MTE",
    tags: ["NR-1", "PGR", "SST"],
  },
  {
    num: "02",
    cat: "Tecnologia",
    catColor: "text-steel-400 bg-steel-600/10 border-steel-600/20",
    emoji: "💻",
    title: "Sistema de Gestão de Obras",
    desc: "Plataforma web completa para controle de cronograma, equipes, medições e custos de obras. Com dashboard executivo e relatórios automáticos.",
    resultado: "Redução de 40% no tempo de relatórios mensais",
    tags: ["Next.js", "Dashboard", "Web App"],
  },
  {
    num: "03",
    cat: "Engenharia",
    catColor: "text-forest-400 bg-forest-500/10 border-forest-500/20",
    emoji: "🏗️",
    title: "Projeto Estrutural Comercial",
    desc: "Projeto estrutural completo, memorial de cálculo e aprovação de edificação comercial de 3 pavimentos. Com emissão de ART e acompanhamento de obra.",
    resultado: "Aprovação em 15 dias no protocolo da prefeitura",
    tags: ["ART", "Estrutural", "Aprovação"],
  },
  {
    num: "04",
    cat: "IA & Automação",
    catColor: "text-forest-400 bg-forest-500/10 border-forest-500/20",
    emoji: "🤖",
    title: "Automação de Relatórios SST",
    desc: "Implementação de sistema com IA para geração automática de relatórios periódicos de segurança do trabalho, integrado ao WhatsApp.",
    resultado: "Economia de 8 horas semanais de trabalho manual",
    tags: ["Python", "Claude AI", "Automação"],
  },
  {
    num: "05",
    cat: "Soluções Digitais",
    catColor: "text-forest-400 bg-forest-500/10 border-forest-500/20",
    emoji: "🌐",
    title: "Site Corporativo com Chatbot",
    desc: "Desenvolvimento de site corporativo moderno com chatbot de atendimento por IA, SEO técnico otimizado e integração com WhatsApp Business.",
    resultado: "+300% em leads qualificados em 90 dias",
    tags: ["Next.js", "SEO", "IA"],
  },
  {
    num: "06",
    cat: "Segurança do Trabalho",
    catColor: "text-forest-400 bg-forest-500/10 border-forest-500/20",
    emoji: "⚗️",
    title: "LTCAT e Laudos de Insalubridade",
    desc: "Levantamento ambiental completo das condições de trabalho de empresa do agronegócio com 80 colaboradores, com emissão de LTCAT e laudos por engenheiro.",
    resultado: "Redução significativa de passivo trabalhista",
    tags: ["LTCAT", "NR-15", "Agronegócio"],
  },
];

export default function PortfolioPage() {
  return (
    <>
      <section className="relative bg-dark-950 pt-36 pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-dark-950" />
        <div className="container-xl relative text-center">
          <span className="eyebrow mb-4 justify-center">Cases de sucesso</span>
          <h1 className="font-heading font-black text-white text-display-md mb-4">
            Projetos <span className="text-gradient">realizados</span>
          </h1>
          <p className="text-steel-400 text-lg max-w-xl mx-auto leading-relaxed">
            Resultados reais entregues para empresas que confiaram nas soluções integradas da Duarte Engenharia.
          </p>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="container-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {projetos.map((p) => (
              <div key={p.num} className="card border-steel-100 hover:border-forest-100 hover:-translate-y-1 flex flex-col">
                <div className="flex items-start justify-between mb-5">
                  <span className="text-3xl">{p.emoji}</span>
                  <span className="font-mono text-[10px] font-bold text-steel-400 bg-steel-50 border border-steel-200 px-2 py-0.5 rounded">
                    {p.num}
                  </span>
                </div>
                <span className={`text-xs font-semibold border rounded px-2.5 py-1 self-start mb-3 ${p.catColor}`}>
                  {p.cat}
                </span>
                <h3 className="font-heading font-bold text-dark-900 text-lg mb-2 leading-snug">{p.title}</h3>
                <p className="text-steel-500 text-sm leading-relaxed flex-1">{p.desc}</p>

                <div className="mt-5 pt-4 border-t border-steel-100 space-y-3">
                  <div className="flex items-start gap-2">
                    <span className="text-green-500 mt-0.5 shrink-0">✓</span>
                    <p className="text-xs font-semibold text-green-700">{p.resultado}</p>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {p.tags.map((t) => (
                      <span key={t} className="text-[10px] font-medium text-steel-500 bg-steel-50 border border-steel-100 px-2 py-0.5 rounded">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
