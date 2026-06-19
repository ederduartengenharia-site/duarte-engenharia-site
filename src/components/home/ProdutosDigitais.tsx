import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";

const produtos = [
  {
    emoji: "📊",
    tag: "Excel · Google Sheets",
    tagColor: "text-forest-400 bg-forest-600/10 border-forest-600/20",
    title: "Planilhas Inteligentes",
    desc: "Controle de obras, gestão de equipes, orçamento e cronograma com dashboards automáticos. Feito por engenheiros, para engenheiros.",
    badge: "Mais vendido",
    badgeColor: "bg-forest-600 text-white",
  },
  {
    emoji: "⛑️",
    tag: "Word · PDF",
    tagColor: "text-steel-300 bg-steel-700/20 border-steel-600/20",
    title: "Kit Documentação SST",
    desc: "Templates prontos para PGR, PCMSO, atas de CIPA, fichas de EPIs e registros de treinamentos. Conforme as NRs vigentes.",
    badge: "Novo",
    badgeColor: "bg-forest-500 text-white",
  },
  {
    emoji: "🤖",
    tag: "IA · WhatsApp",
    tagColor: "text-forest-300 bg-forest-700/15 border-forest-700/20",
    title: "Agente de IA Personalizado",
    desc: "Configure um assistente inteligente para atendimento, qualificação de leads e respostas automáticas no WhatsApp da sua empresa.",
    badge: null,
    badgeColor: "",
  },
  {
    emoji: "📋",
    tag: "Web · App",
    tagColor: "text-steel-400 bg-steel-700/15 border-steel-600/20",
    title: "Sistemas de Gestão",
    desc: "Plataformas web para controle de obras, clientes, estoque ou segurança do trabalho. Desenvolvidos sob medida.",
    badge: null,
    badgeColor: "",
  },
];

export default function ProdutosDigitais() {
  return (
    <section className="section bg-dark-950 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(11,94,46,0.08),_transparent_60%)]" />

      <div className="container-xl relative">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <span className="eyebrow mb-4">Pronto para usar</span>
            <h2 className="font-heading font-black text-white text-display-sm">
              Produtos <span className="text-gradient">Digitais</span>
            </h2>
            <p className="text-steel-400 mt-3 max-w-md leading-relaxed">
              Ferramentas desenvolvidas por profissionais de engenharia para a realidade do seu negócio.
            </p>
          </div>
          <Link href="/produtos" className="btn btn-secondary btn-md shrink-0">
            Ver catálogo completo <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {produtos.map((p) => (
            <div
              key={p.title}
              className="card-dark border border-white/6 group hover:border-forest-700/40 flex flex-col"
            >
              <div className="flex items-start justify-between mb-5">
                <span className="text-3xl">{p.emoji}</span>
                {p.badge && (
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${p.badgeColor}`}>
                    {p.badge}
                  </span>
                )}
              </div>
              <span className={`text-xs font-semibold border rounded px-2.5 py-1 self-start mb-3 ${p.tagColor}`}>
                {p.tag}
              </span>
              <h3 className="font-heading font-bold text-white text-lg mb-2">{p.title}</h3>
              <p className="text-steel-400 text-sm leading-relaxed flex-1">{p.desc}</p>
              <Link
                href="/produtos"
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold
                           text-forest-400 hover:text-forest-300 transition-colors group-hover:gap-2.5"
              >
                Saiba mais <ExternalLink size={12} />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
