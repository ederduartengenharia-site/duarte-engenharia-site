const etapas = [
  {
    num: "01",
    title: "Diagnóstico",
    desc: "Analisamos a fundo a realidade da sua empresa: processos, riscos, lacunas e oportunidades. Sem diagnóstico real, não há solução eficaz.",
    detalhe: "Reunião técnica · Visita in loco · Análise documental",
    border: "border-forest-500/40 bg-forest-600/5",
    badge: "text-forest-400 border-forest-500/30 bg-forest-600/10",
  },
  {
    num: "02",
    title: "Planejamento",
    desc: "Desenhamos a solução mais adequada, com escopo claro, cronograma definido e investimento transparente. Você aprova antes de começar.",
    detalhe: "Proposta detalhada · Cronograma · Definição de escopo",
    border: "border-forest-400/30 bg-forest-500/5",
    badge: "text-forest-300 border-forest-400/30 bg-forest-500/10",
  },
  {
    num: "03",
    title: "Execução",
    desc: "Colocamos em prática com rigor técnico, usando tecnologia para garantir qualidade, agilidade e comunicação constante durante todo o processo.",
    detalhe: "Desenvolvimento · Implantação · Relatórios de andamento",
    border: "border-steel-500/30 bg-steel-600/5",
    badge: "text-steel-400 border-steel-500/30 bg-steel-600/10",
  },
  {
    num: "04",
    title: "Suporte",
    desc: "Acompanhamos a operação pós-entrega, garantindo que as soluções funcionem e evoluam junto com as necessidades da sua empresa.",
    detalhe: "Treinamento · Suporte técnico · Atualizações",
    border: "border-forest-600/35 bg-forest-700/5",
    badge: "text-forest-400 border-forest-600/30 bg-forest-700/10",
  },
];

export default function Metodologia() {
  return (
    <section className="section bg-dark-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(11,94,46,0.05)_0%,transparent_50%,rgba(19,78,35,0.04)_100%)]" />

      <div className="container-xl relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Esquerda */}
          <div>
            <span className="eyebrow mb-4">Como trabalhamos</span>
            <h2 className="font-heading font-black text-white text-display-sm mb-5">
              Método que<br />
              <span className="text-gradient">gera resultado</span>
            </h2>
            <p className="text-steel-400 leading-relaxed mb-8">
              Cada projeto segue um processo estruturado que elimina improviso,
              reduz retrabalho e mantém você informado em cada etapa da jornada.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {[
                { v: "100%", l: "Projetos com escopo definido" },
                { v: "< 24h", l: "Tempo de resposta inicial" },
                { v: "0",    l: "Surpresas no orçamento" },
                { v: "∞",    l: "Suporte pós-entrega" },
              ].map((s) => (
                <div key={s.l} className="bg-white/[0.04] rounded-xl p-4 border border-white/[0.06]">
                  <div className="font-heading font-black text-white text-2xl">{s.v}</div>
                  <div className="text-steel-500 text-xs mt-1">{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Direita — etapas */}
          <div className="space-y-4">
            {etapas.map((e) => (
              <div
                key={e.num}
                className={`rounded-2xl border p-5 ${e.border}
                            hover:scale-[1.01] transition-transform duration-200`}
              >
                <div className="flex items-start gap-4">
                  <span className={`font-mono text-xs font-bold px-2 py-1 rounded border
                                   ${e.badge} shrink-0 mt-0.5`}>
                    {e.num}
                  </span>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-heading font-bold text-white text-base mb-1">{e.title}</h3>
                    <p className="text-steel-400 text-sm leading-relaxed mb-2">{e.desc}</p>
                    <p className="text-steel-600 text-xs font-medium">{e.detalhe}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
