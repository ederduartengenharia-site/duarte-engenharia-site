import CTA from "@/components/home/CTA";

export const metadata = {
  title: "Produtos Digitais | Duarte Engenharia",
  description: "Planilhas inteligentes, sistemas, templates e ferramentas digitais da Duarte Engenharia.",
};

const produtos = [
  {
    emoji: "📊",
    title: "Planilha de Controle de Obras",
    desc: "Controle completo de cronograma, custos, equipes e medições. Com dashboards automáticos.",
    tag: "Excel",
    preco: "R$ 97,00",
  },
  {
    emoji: "⛑️",
    title: "Kit Documentação SST",
    desc: "Templates prontos para PGR, PCMSO, atas de CIPA, registros de treinamentos e mais.",
    tag: "Word / PDF",
    preco: "R$ 127,00",
  },
  {
    emoji: "📋",
    title: "Planilha de Gestão de RH",
    desc: "Controle de funcionários, férias, faltas, horas extras e folha de pagamento simplificada.",
    tag: "Excel",
    preco: "R$ 67,00",
  },
  {
    emoji: "🏗️",
    title: "Template de Proposta Comercial",
    desc: "Modelo profissional de proposta para empresas de engenharia e construção civil.",
    tag: "Word",
    preco: "R$ 37,00",
  },
  {
    emoji: "📈",
    title: "Dashboard de Indicadores SST",
    desc: "Painel de controle para acompanhamento de indicadores de segurança do trabalho em tempo real.",
    tag: "Excel",
    preco: "R$ 87,00",
  },
  {
    emoji: "💬",
    title: "Agente de IA para Atendimento",
    desc: "Configuração de agente de inteligência artificial para atendimento automatizado no WhatsApp.",
    tag: "IA / WhatsApp",
    preco: "Sob consulta",
  },
];

export default function ProdutosPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-primary-900 to-primary-700 text-white pt-32 pb-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <span className="text-accent-400 font-semibold text-sm uppercase tracking-widest">Pronto para usar</span>
          <h1 className="text-4xl md:text-5xl font-heading font-black mt-2 mb-4">Produtos Digitais</h1>
          <p className="text-gray-300 text-lg max-w-xl mx-auto">
            Ferramentas desenvolvidas por profissionais de engenharia para a realidade do seu negócio.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {produtos.map((p) => (
              <div key={p.title} className="card border border-gray-100 hover:border-primary-200 flex flex-col">
                <span className="text-4xl mb-4">{p.emoji}</span>
                <span className="text-xs font-semibold text-accent-500 uppercase tracking-wider mb-2">{p.tag}</span>
                <h3 className="font-heading font-bold text-primary-800 text-lg mb-2">{p.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed flex-1">{p.desc}</p>
                <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between">
                  <span className="font-heading font-black text-primary-800 text-lg">{p.preco}</span>
                  <button className="text-sm btn-primary py-2 px-4">
                    Adquirir
                  </button>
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
