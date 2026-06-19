import { Quote } from "lucide-react";

const depoimentos = [
  {
    texto: "A Duarte Engenharia resolveu toda a documentação de segurança da nossa empresa com uma agilidade impressionante. O PGR ficou impecável e passamos na fiscalização sem nenhuma irregularidade.",
    nome: "Carlos Silva",
    cargo: "Gerente de Operações",
    empresa: "Metalúrgica Primak",
    setor: "Indústria",
  },
  {
    texto: "O sistema de gestão de obras que desenvolveram para nós transformou nossa operação. Antes, perdíamos horas em planilhas manuais. Hoje, controlamos tudo em tempo real pelo celular.",
    nome: "Ana Paula Ferreira",
    cargo: "Diretora Técnica",
    empresa: "Construtora Ferreira & Filhos",
    setor: "Construção Civil",
  },
  {
    texto: "Contratamos o serviço de automação com IA para geração de relatórios técnicos. O resultado superou as expectativas — economizamos mais de 8 horas por semana e eliminamos erros.",
    nome: "Roberto Mendes",
    cargo: "Proprietário",
    empresa: "Agropecuária Mendes",
    setor: "Agronegócio",
  },
];

export default function Depoimentos() {
  return (
    <section className="section bg-steel-50">
      <div className="container-xl">
        <div className="text-center max-w-xl mx-auto mb-14">
          <span className="eyebrow mb-4">Resultados reais</span>
          <h2 className="font-heading font-black text-steel-800 text-display-sm">
            O que dizem nossos <span className="text-gradient">clientes</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {depoimentos.map((d, i) => (
            <div
              key={d.nome}
              className={`card border-steel-100 flex flex-col
                ${i === 1 ? "md:-translate-y-4 border-forest-200 shadow-glow-green-md" : ""}`}
            >
              <Quote size={32} className="text-forest-100 mb-4" />
              <p className="text-steel-600 text-sm leading-relaxed flex-1 italic">
                &ldquo;{d.texto}&rdquo;
              </p>
              <div className="mt-6 pt-5 border-t border-steel-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-forest-600 flex items-center justify-center
                                text-sm font-bold text-white shrink-0">
                  {d.nome.charAt(0)}
                </div>
                <div className="min-w-0">
                  <p className="font-heading font-bold text-steel-800 text-sm truncate">{d.nome}</p>
                  <p className="text-xs text-steel-400 truncate">{d.cargo} · {d.empresa}</p>
                </div>
                <span className="ml-auto shrink-0 text-[10px] font-semibold text-forest-700
                                 bg-forest-50 border border-forest-200 px-2 py-0.5 rounded-full">
                  {d.setor}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
