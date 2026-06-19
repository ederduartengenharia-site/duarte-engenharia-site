const setores = [
  { emoji: "🌾", label: "Agronegócio",     desc: "Fazendas e beneficiadoras" },
  { emoji: "🏭", label: "Indústria",       desc: "Fábricas e plantas" },
  { emoji: "🏢", label: "Construção Civil",desc: "Construtoras" },
  { emoji: "🛒", label: "Comércio",        desc: "Varejo e atacado" },
  { emoji: "⚙️", label: "Serviços",        desc: "Prestadoras de serviço" },
  { emoji: "🔌", label: "Energia",         desc: "Geração e distribuição" },
  { emoji: "🏥", label: "Saúde",           desc: "Clínicas e hospitais" },
  { emoji: "🎓", label: "Educação",        desc: "Escolas e instituições" },
];

export default function Setores() {
  return (
    <section id="setores" className="section-sm bg-steel-50 border-t border-steel-100">
      <div className="container-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="eyebrow mb-3">Alcance amplo</span>
            <h2 className="font-heading font-black text-steel-800 text-display-sm">
              Setores Atendidos
            </h2>
          </div>
          <p className="text-steel-500 text-sm leading-relaxed max-w-xs md:text-right">
            Nossas soluções se adaptam às particularidades de cada segmento de mercado.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {setores.map((s) => (
            <div
              key={s.label}
              className="group flex flex-col items-center text-center gap-2.5 p-4 rounded-xl
                         bg-white border border-steel-100 hover:border-forest-300
                         hover:shadow-card-hover cursor-default transition-all duration-200"
            >
              <span className="text-2xl group-hover:scale-110 transition-transform duration-200">
                {s.emoji}
              </span>
              <div>
                <span className="block text-xs font-bold text-steel-700 leading-tight">{s.label}</span>
                <span className="block text-[10px] text-steel-400 mt-0.5 leading-tight">{s.desc}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
