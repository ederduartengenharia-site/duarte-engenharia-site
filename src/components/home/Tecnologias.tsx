const capacidades = [
  { icon: "📊", title: "Dashboards e Indicadores",    desc: "Painéis de gestão que transformam dados em decisões. Acompanhe obras, equipes, custos e indicadores de SST em tempo real." },
  { icon: "⚙️", title: "Automação de Processos",      desc: "Eliminamos tarefas repetitivas e manuais do seu dia a dia — relatórios, controles, notificações e registros gerados automaticamente." },
  { icon: "🤖", title: "Inteligência Artificial",     desc: "IA aplicada à análise de documentos, geração de laudos e relatórios técnicos, atendimento automatizado e suporte à decisão." },
  { icon: "🗂️", title: "Sistemas de Gestão",         desc: "Plataformas sob medida para controle de obras, gestão de SST, controle de clientes e processos internos da sua empresa." },
  { icon: "🌐", title: "Presença Digital",            desc: "Sites, plataformas e conteúdo digital que posicionam sua empresa com credibilidade e profissionalismo no mercado." },
  { icon: "📋", title: "Ferramentas e Templates",     desc: "Planilhas inteligentes, modelos de documentos técnicos e ferramentas prontas para uso imediato na sua operação." },
];

export default function Tecnologias() {
  return (
    <section className="section bg-steel-50">
      <div className="container-xl">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-14">
          <div>
            <span className="eyebrow mb-4">Como potencializamos resultados</span>
            <h2 className="font-heading font-black text-steel-800 text-display-sm leading-tight">
              Tecnologia a serviço <br />
              <span className="text-gradient">do seu negócio</span>
            </h2>
          </div>
          <p className="text-steel-500 leading-relaxed">
            Utilizamos as melhores ferramentas disponíveis — não para impressionar, mas para
            entregar soluções que funcionam na prática e geram impacto real na operação das
            empresas que atendemos.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {capacidades.map((c) => (
            <div key={c.title} className="card border-steel-100 hover:border-forest-200 hover:-translate-y-1 group">
              <span className="text-3xl mb-4 block">{c.icon}</span>
              <h3 className="font-heading font-bold text-steel-800 text-base mb-2">{c.title}</h3>
              <p className="text-steel-500 text-sm leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>

        {/* IA highlight */}
        <div className="mt-6 rounded-2xl bg-steel-800 border border-white/[0.06] p-6
                        flex flex-col md:flex-row items-center gap-6">
          <div className="w-12 h-12 rounded-xl bg-forest-600/15 border border-forest-600/25
                          flex items-center justify-center shrink-0">
            <span className="text-2xl">🧠</span>
          </div>
          <div className="flex-1 text-center md:text-left">
            <h3 className="font-heading font-bold text-white text-lg mb-1">
              Inteligência Artificial na prática
            </h3>
            <p className="text-steel-400 text-sm leading-relaxed">
              Implantamos IA diretamente nos processos da sua empresa — análise de documentos,
              geração de relatórios, atendimento automatizado e suporte técnico inteligente.
              Sem necessidade de conhecimento técnico da sua parte.
            </p>
          </div>
          <div className="shrink-0">
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-forest-300
                             bg-forest-600/15 border border-forest-600/25 rounded-full px-4 py-2">
              <span className="w-1.5 h-1.5 rounded-full bg-forest-400 animate-pulse" />
              Em operação
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
