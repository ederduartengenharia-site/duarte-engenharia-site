import Link from "next/link";
import { ArrowRight } from "lucide-react";

const areas = [
  {
    num: "01",
    emoji: "⛑️",
    title: "Engenharia de Segurança do Trabalho",
    short: "Documentação técnica completa, conformidade com NRs e proteção da empresa e dos colaboradores.",
    itens: ["PGR · PGRTR · PCMSO","LTCAT · PPP · LTIP","AET · APR · PT","Gestão de SST","Perícias Judiciais"],
    href: "/servicos#seguranca",
    card: "from-forest-500/12 to-forest-400/6 border-forest-500/20",
    num_color: "text-forest-400",
    tag: "bg-forest-500/12 text-forest-300 border-forest-500/20",
  },
  {
    num: "02",
    emoji: "🏗️",
    title: "Engenharia e Consultoria",
    short: "Projetos técnicos com ART, planejamento de obras, consultoria empresarial e soluções técnicas personalizadas.",
    itens: ["Projetos Técnicos com ART","Planejamento e Cronogramas","Consultoria Técnica","Gestão de Contratos","Regularizações"],
    href: "/servicos#engenharia",
    card: "from-forest-400/10 to-forest-500/5 border-forest-400/20",
    num_color: "text-forest-300",
    tag: "bg-forest-400/12 text-forest-200 border-forest-400/20",
  },
  {
    num: "03",
    emoji: "📊",
    title: "Dados, Automação e IA",
    short: "Dashboards, indicadores, Power BI, automações e inteligência artificial aplicada à sua operação.",
    itens: ["Dashboards · Power BI","KPIs e Indicadores","Excel Avançado e VBA","Automação de Processos","IA Aplicada ao Negócio"],
    href: "/servicos#tecnologia",
    card: "from-steel-700/20 to-steel-600/10 border-steel-600/20",
    num_color: "text-steel-400",
    tag: "bg-steel-700/20 text-steel-300 border-steel-600/25",
  },
  {
    num: "04",
    emoji: "💼",
    title: "Soluções Empresariais Digitais",
    short: "Sites corporativos, produtos digitais, treinamentos e ferramentas prontas para impulsionar sua empresa.",
    itens: ["Sites e Plataformas Web","Produtos e Kits Digitais","Treinamentos e Apostilas","Documentos e Templates","Marketing Digital"],
    href: "/servicos#digital",
    card: "from-forest-500/8 to-dark-700/10 border-forest-500/15",
    num_color: "text-forest-400",
    tag: "bg-forest-500/10 text-forest-300 border-forest-500/15",
  },
];

export default function AreasAtuacao() {
  return (
    <section className="section bg-dark-950 relative overflow-hidden">
      <div className="absolute inset-0 bg-dots opacity-100" />
      <div className="absolute inset-0 bg-gradient-to-b from-dark-950 via-transparent to-dark-950" />

      <div className="container-xl relative">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="eyebrow mb-4">O que entregamos</span>
          <h2 className="font-heading font-black text-white text-display-sm mb-4">
            Soluções integradas para <br />
            <span className="text-gradient">cada necessidade</span>
          </h2>
          <p className="text-steel-400 leading-relaxed">
            Da documentação de segurança ao projeto estrutural, da análise de dados
            à automação inteligente — a Duarte Engenharia atende com responsabilidade técnica.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {areas.map((a) => (
            <div
              key={a.num}
              className={`relative rounded-2xl border bg-gradient-to-br ${a.card}
                          p-7 group hover:-translate-y-1 transition-all duration-300`}
            >
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{a.emoji}</span>
                  <span className={`font-mono text-sm font-bold ${a.num_color}`}>{a.num}</span>
                </div>
                <Link
                  href={a.href}
                  className="opacity-0 group-hover:opacity-100 transition-opacity
                             flex items-center gap-1.5 text-xs font-semibold text-steel-300 hover:text-white"
                >
                  Ver detalhes <ArrowRight size={12} />
                </Link>
              </div>

              <h3 className="font-heading font-bold text-white text-xl mb-2 leading-tight">{a.title}</h3>
              <p className="text-steel-400 text-sm leading-relaxed mb-5">{a.short}</p>

              <div className="flex flex-wrap gap-2">
                {a.itens.map((it) => (
                  <span key={it} className={`text-xs font-medium px-2.5 py-1 rounded-lg border ${a.tag}`}>
                    {it}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link href="/servicos" className="btn btn-secondary btn-md inline-flex">
            Ver todos os serviços <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
