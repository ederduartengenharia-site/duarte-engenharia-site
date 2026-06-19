import Link from "next/link";
import { ArrowRight, CheckCircle } from "lucide-react";

const documentos = [
  { sigla: "PGR",    nome: "Programa de Gerenciamento de Riscos",       nr: "NR-01", obrigatorio: true },
  { sigla: "PGRTR",  nome: "PGR no Trabalho Rural",                     nr: "NR-31", obrigatorio: true },
  { sigla: "PCMSO",  nome: "Programa de Controle Médico de Saúde Ocupacional", nr: "NR-07", obrigatorio: true },
  { sigla: "LTCAT",  nome: "Laudo Técnico das Condições Ambientais",    nr: "INSS",  obrigatorio: true },
  { sigla: "PPP",    nome: "Perfil Profissiográfico Previdenciário",    nr: "INSS",  obrigatorio: false },
  { sigla: "LTIP",   nome: "Laudo de Insalubridade e Periculosidade",  nr: "NR-15/16", obrigatorio: false },
  { sigla: "AET",    nome: "Análise Ergonômica do Trabalho",            nr: "NR-17", obrigatorio: false },
  { sigla: "APR",    nome: "Análise Preliminar de Riscos",              nr: "—",     obrigatorio: false },
  { sigla: "PT",     nome: "Permissão de Trabalho",                     nr: "—",     obrigatorio: false },
  { sigla: "SST",    nome: "Gestão Integrada de SST",                   nr: "—",     obrigatorio: false },
];

export default function SegurancaDestaque() {
  return (
    <section className="section bg-white relative overflow-hidden">
      <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-forest-50/70 hidden lg:block" />
      <div className="absolute right-1/3 top-0 bottom-0 w-px bg-forest-100 hidden lg:block" />

      <div className="container-xl relative">
        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* Texto */}
          <div>
            <span className="eyebrow mb-4">Conformidade legal · NRs vigentes</span>
            <h2 className="font-heading font-black text-steel-800 text-display-sm mb-4 leading-tight">
              Segurança do Trabalho <br />
              <span className="text-gradient">completa e técnica</span>
            </h2>
            <p className="text-steel-500 leading-relaxed mb-5">
              A conformidade com a legislação de SST é obrigação legal e proteção estratégica —
              evita multas, embargos e passivos trabalhistas, além de proteger a vida dos colaboradores.
            </p>
            <p className="text-steel-500 leading-relaxed mb-8">
              A Duarte Engenharia elabora toda a documentação obrigatória com responsabilidade
              técnica de engenheiro habilitado, conforme as Normas Regulamentadoras vigentes,
              com atendimento presencial e remoto.
            </p>

            <div className="space-y-2 mb-8">
              {[
                "Documentação elaborada por engenheiro de segurança habilitado (CREA)",
                "Conformidade com todas as NRs vigentes",
                "Atendimento presencial e remoto em todo o Brasil",
                "Suporte em fiscalizações, auditorias e perícias",
                "Perícias judiciais e extrajudiciais",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 text-sm text-steel-600">
                  <CheckCircle size={16} className="text-forest-500 shrink-0" />
                  {item}
                </div>
              ))}
            </div>

            <Link href="/servicos#seguranca" className="btn btn-primary btn-lg font-bold shadow-glow-green">
              Ver documentação completa <ArrowRight size={18} />
            </Link>
          </div>

          {/* Grade de documentos */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {documentos.map((d) => (
              <div
                key={d.sigla}
                className="bg-white rounded-xl border border-steel-100 hover:border-forest-300
                           hover:shadow-card-hover p-4 transition-all duration-200 group"
              >
                <div className="flex items-start gap-3">
                  <div
                    className="w-12 h-12 rounded-lg bg-forest-50 border border-forest-100
                               flex items-center justify-center shrink-0
                               group-hover:bg-forest-500 transition-colors duration-300"
                  >
                    <span className="font-heading font-black text-forest-600 text-[10px]
                                     group-hover:text-white transition-colors leading-tight text-center px-0.5">
                      {d.sigla}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 mb-0.5 flex-wrap">
                      <h3 className="font-semibold text-steel-800 text-xs leading-snug">{d.nome}</h3>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[9px] font-bold text-steel-400 uppercase tracking-wider">{d.nr}</span>
                      {d.obrigatorio && (
                        <span className="text-[9px] font-bold text-red-600 bg-red-50 border border-red-100 px-1.5 py-0.5 rounded-full">
                          Obrigatório
                        </span>
                      )}
                    </div>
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
