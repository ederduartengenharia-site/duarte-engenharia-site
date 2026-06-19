import Link from "next/link";
import { CheckCircle, ArrowRight } from "lucide-react";
import CTA from "@/components/home/CTA";

export const metadata = {
  title: "Serviços",
  description: "Engenharia de Segurança do Trabalho, Projetos Técnicos, Dados, Automação, IA e Soluções Empresariais — catálogo completo da Duarte Engenharia.",
};

const servicos = [
  {
    id: "seguranca",
    num: "01",
    emoji: "⛑️",
    title: "Engenharia de Segurança do Trabalho",
    desc: "Documentação técnica completa, elaborada por engenheiro de segurança habilitado (CREA), em conformidade com todas as NRs vigentes.",
    accent: "border-l-forest-500",
    tagColor: "text-forest-400 bg-forest-500/10 border-forest-500/20",
    itens: [
      { nome: "PGR — Programa de Gerenciamento de Riscos", desc: "Documento obrigatório pela NR-01 que integra o GRO, identificando perigos, avaliando riscos e estabelecendo medidas preventivas." },
      { nome: "PGRTR — PGR no Trabalho Rural", desc: "Programa voltado às atividades rurais conforme NR-31, contemplando riscos específicos do setor agrícola e agroindustrial." },
      { nome: "PCMSO — Controle Médico de Saúde Ocupacional", desc: "Programa regulamentado pela NR-07 para acompanhamento da saúde ocupacional dos trabalhadores através de exames e monitoramentos." },
      { nome: "LTCAT — Laudo Técnico das Condições Ambientais", desc: "Documento para caracterização da exposição a agentes nocivos para fins previdenciários e aposentadoria especial." },
      { nome: "PPP — Perfil Profissiográfico Previdenciário", desc: "Documento histórico do trabalhador com registros ambientais, administrativos e ocupacionais exigido pelo INSS." },
      { nome: "LTIP — Laudo de Insalubridade e Periculosidade", desc: "Avaliação técnica para caracterização de atividades insalubres e perigosas conforme NR-15 e NR-16." },
      { nome: "AET — Análise Ergonômica do Trabalho", desc: "Estudo técnico previsto na NR-17 para avaliação das condições ergonômicas dos postos de trabalho." },
      { nome: "APR — Análise Preliminar de Riscos", desc: "Ferramenta preventiva para identificação antecipada de riscos antes da execução de atividades críticas." },
      { nome: "PT — Permissão de Trabalho", desc: "Documento formal para controle de atividades críticas e garantia da adoção de medidas de segurança." },
      { nome: "Inventários Técnicos", desc: "Máquinas e equipamentos, produtos químicos, espaços confinados, trabalho em altura e inventário de riscos." },
      { nome: "Gestão Integrada de SST", desc: "Implantação, acompanhamento e melhoria contínua dos processos de Saúde e Segurança no Trabalho." },
      { nome: "Perícias Judiciais e Extrajudiciais", desc: "Assistência técnica especializada em demandas trabalhistas, previdenciárias e técnicas." },
    ],
  },
  {
    id: "engenharia",
    num: "02",
    emoji: "🏗️",
    title: "Engenharia e Consultoria",
    desc: "Projetos técnicos com ART, planejamento de obras, consultoria empresarial e soluções técnicas personalizadas para cada demanda.",
    accent: "border-l-forest-400",
    tagColor: "text-forest-300 bg-forest-400/10 border-forest-400/20",
    itens: [
      { nome: "Consultoria Técnica Empresarial", desc: "Diagnósticos, pareceres técnicos e orientação estratégica para tomada de decisão." },
      { nome: "Planejamento de Obras", desc: "Cronograma físico-financeiro, orçamento detalhado e gestão de recursos do início ao fim." },
      { nome: "Cronogramas e MS Project", desc: "Planejamento e controle de prazos com ferramentas profissionais de gestão de projetos." },
      { nome: "Gestão de Contratos", desc: "Elaboração, análise e acompanhamento de contratos técnicos e administrativos." },
      { nome: "Gestão de Contratadas", desc: "Fiscalização, controle e qualificação de empresas contratadas." },
      { nome: "Planejamento Industrial", desc: "Otimização de processos produtivos, layout industrial e fluxo de operações." },
      { nome: "Controle de Custos e Produtividade", desc: "Indicadores e sistemas de controle financeiro e operacional de obras e projetos." },
      { nome: "Gestão Documental", desc: "Organização, controle e rastreabilidade de documentos técnicos e administrativos." },
      { nome: "Desenvolvimento de Procedimentos", desc: "Elaboração de procedimentos operacionais, instruções de trabalho e normas internas." },
      { nome: "Regularizações", desc: "Regularização de imóveis, habite-se e documentação técnica para órgãos competentes." },
      { nome: "Análise de Riscos", desc: "Identificação, avaliação e tratamento de riscos técnicos, operacionais e legais." },
      { nome: "Soluções Técnicas Personalizadas", desc: "Projetos e laudos específicos para demandas que exigem análise técnica especializada." },
    ],
  },
  {
    id: "tecnologia",
    num: "03",
    emoji: "📊",
    title: "Dados, Automação e Inteligência Artificial",
    desc: "Ferramentas e soluções que transformam dados em decisão, eliminam processos manuais e aumentam a produtividade operacional.",
    accent: "border-l-steel-600",
    tagColor: "text-steel-400 bg-steel-600/10 border-steel-600/20",
    itens: [
      { nome: "Dashboards Gerenciais", desc: "Painéis visuais para acompanhamento de indicadores operacionais, financeiros e estratégicos em tempo real." },
      { nome: "Power BI", desc: "Desenvolvimento de dashboards e análises avançadas de dados com a plataforma Microsoft Power BI." },
      { nome: "Indicadores de Desempenho (KPIs)", desc: "Criação e monitoramento de métricas para gestão, controle e tomada de decisão baseada em dados." },
      { nome: "Excel Avançado e VBA", desc: "Automação de planilhas, relatórios e rotinas empresariais com Excel e macros VBA." },
      { nome: "Sistemas de Gestão", desc: "Desenvolvimento de ferramentas para controle operacional e administrativo sob medida." },
      { nome: "Automação de Processos", desc: "Integração de informações e eliminação de tarefas repetitivas através de scripts e automações." },
      { nome: "Soluções com Inteligência Artificial", desc: "Aplicação prática de IA para aumento de produtividade, análise de documentos e automação de processos empresariais." },
    ],
  },
  {
    id: "digital",
    num: "04",
    emoji: "💼",
    title: "Soluções Empresariais Digitais",
    desc: "Presença digital profissional e ferramentas prontas para que sua empresa se destaque e conquiste mais clientes.",
    accent: "border-l-forest-500",
    tagColor: "text-forest-400 bg-forest-500/10 border-forest-500/20",
    itens: [
      { nome: "Sites Corporativos", desc: "Sites profissionais, rápidos, otimizados para SEO e prontos para converter visitantes em clientes." },
      { nome: "Produtos Digitais", desc: "Planilhas profissionais, dashboards personalizados, checklists técnicos e kits documentais." },
      { nome: "Treinamentos e Certificados", desc: "Elaboração de treinamentos técnicos, apostilas e modelos de certificados de capacitação." },
      { nome: "Marketing Digital", desc: "Estratégia e gestão de presença digital: redes sociais, tráfego pago e conteúdo técnico." },
    ],
  },
];

export default function ServicosPage() {
  return (
    <>
      <section className="relative bg-dark-950 pt-36 pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-dark-950" />
        <div className="container-xl relative text-center">
          <span className="eyebrow mb-4 justify-center">Catálogo de soluções</span>
          <h1 className="font-heading font-black text-white text-display-md mb-4">
            Soluções <span className="text-gradient">completas</span>
          </h1>
          <p className="text-steel-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Quatro grandes áreas integradas — do projeto técnico à transformação digital,
            com responsabilidade técnica em cada entrega.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mt-10">
            {servicos.map((s) => (
              <a key={s.id} href={`#${s.id}`} className="btn btn-secondary btn-sm text-xs">
                <span className="font-mono text-[10px] text-forest-400">{s.num}</span>
                {s.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="py-8 bg-white">
        <div className="container-xl space-y-5">
          {servicos.map((s) => (
            <div key={s.id} id={s.id} className={`scroll-mt-24 rounded-2xl border border-steel-100 border-l-4 ${s.accent} overflow-hidden`}>
              <div className="bg-steel-50 px-8 py-6 flex flex-col md:flex-row md:items-center gap-4">
                <span className="text-4xl">{s.emoji}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <span className={`num-badge ${s.tagColor}`}>{s.num}</span>
                    <h2 className="font-heading font-bold text-dark-900 text-xl">{s.title}</h2>
                  </div>
                  <p className="text-steel-500 text-sm leading-relaxed">{s.desc}</p>
                </div>
                <Link href="/proposta" className="btn btn-primary btn-sm shrink-0">
                  Solicitar <ArrowRight size={14} />
                </Link>
              </div>
              <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {s.itens.map((item) => (
                  <div key={item.nome} className="flex items-start gap-3 p-4 rounded-xl hover:bg-steel-50 transition-colors">
                    <CheckCircle size={16} className="text-forest-500 shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-heading font-semibold text-dark-800 text-sm mb-1">{item.nome}</h3>
                      <p className="text-steel-500 text-xs leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <CTA />
    </>
  );
}
