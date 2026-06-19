import Link from "next/link";
import CTA from "@/components/home/CTA";

export const metadata = {
  title: "Blog Técnico",
  description: "Artigos e conteúdos sobre engenharia, segurança do trabalho, tecnologia e inovação.",
};

const posts = [
  {
    slug: "pgr-nr1-2024",
    cat: "Segurança do Trabalho",
    catColor: "text-forest-400 bg-forest-500/10 border-forest-500/20",
    emoji: "📋",
    title: "PGR: O que toda empresa precisa saber para estar em conformidade com a NR-1",
    desc: "Entenda o que é o Programa de Gerenciamento de Riscos, quem é obrigado a ter, como elaborar corretamente e as penalidades para quem não cumpre.",
    data: "15 Jun 2025",
    leitura: "5 min",
    destaque: true,
  },
  {
    slug: "ia-engenharia-2025",
    cat: "Tecnologia",
    catColor: "text-steel-400 bg-steel-600/10 border-steel-600/20",
    emoji: "🤖",
    title: "Como a Inteligência Artificial está transformando a Engenharia em 2025",
    desc: "IA, automação e análise de dados estão revolucionando a gestão de obras, elaboração de projetos e o controle de segurança. Veja casos práticos.",
    data: "02 Jun 2025",
    leitura: "7 min",
    destaque: false,
  },
  {
    slug: "ltcat-vs-insalubridade",
    cat: "Segurança do Trabalho",
    catColor: "text-forest-400 bg-forest-500/10 border-forest-500/20",
    emoji: "⚗️",
    title: "LTCAT x Laudo de Insalubridade: entenda a diferença de uma vez por todas",
    desc: "Documentos distintos, finalidades diferentes. Saiba quando cada um é exigido, quem pode elaborar e o que acontece quando a empresa não tem os dois.",
    data: "20 Mai 2025",
    leitura: "4 min",
    destaque: false,
  },
  {
    slug: "dashboard-gestao",
    cat: "Tecnologia",
    catColor: "text-steel-400 bg-steel-600/10 border-steel-600/20",
    emoji: "📊",
    title: "Por que sua empresa de engenharia precisa de um Dashboard de gestão",
    desc: "Chega de gerenciar obras e equipes no Excel. Veja como um dashboard integrado pode reduzir erros, economizar tempo e melhorar suas decisões.",
    data: "05 Mai 2025",
    leitura: "6 min",
    destaque: false,
  },
  {
    slug: "automacao-sst",
    cat: "IA & Automação",
    catColor: "text-forest-400 bg-forest-500/10 border-forest-500/20",
    emoji: "⚡",
    title: "Automatizando a gestão de SST: do registro ao relatório sem trabalho manual",
    desc: "Como usar Python, planilhas inteligentes e agentes de IA para eliminar horas de trabalho burocrático na gestão de segurança do trabalho.",
    data: "18 Abr 2025",
    leitura: "8 min",
    destaque: false,
  },
  {
    slug: "regularizacao-imovel",
    cat: "Engenharia",
    catColor: "text-forest-400 bg-forest-500/10 border-forest-500/20",
    emoji: "🏗️",
    title: "Regularização de imóveis: guia completo para evitar multas e embaraços legais",
    desc: "Entenda o processo de regularização de edificações, documentos necessários, prazos e como um engenheiro pode agilizar todo o procedimento.",
    data: "01 Abr 2025",
    leitura: "5 min",
    destaque: false,
  },
];

export default function BlogPage() {
  const [destaque, ...resto] = posts;

  return (
    <>
      <section className="relative bg-dark-950 pt-36 pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-dark-950" />
        <div className="container-xl relative text-center">
          <span className="eyebrow mb-4 justify-center">Conhecimento técnico</span>
          <h1 className="font-heading font-black text-white text-display-md mb-4">
            Blog <span className="text-gradient">Técnico</span>
          </h1>
          <p className="text-steel-400 text-lg max-w-xl mx-auto leading-relaxed">
            Conteúdo especializado em engenharia, segurança do trabalho, tecnologia e inovação para profissionais e empresas.
          </p>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="container-xl">
          {/* Post destaque */}
          <div className="card border-steel-100 hover:border-forest-200 mb-6 flex flex-col md:flex-row gap-6 items-start">
            <span className="text-5xl shrink-0">{destaque.emoji}</span>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <span className={`text-xs font-semibold border rounded px-2.5 py-1 ${destaque.catColor}`}>
                  {destaque.cat}
                </span>
                <span className="text-xs font-bold text-forest-500 bg-forest-500/10 border border-forest-500/20 px-2.5 py-1 rounded">
                  Em destaque
                </span>
                <span className="text-xs text-steel-400">{destaque.data} · {destaque.leitura} de leitura</span>
              </div>
              <h2 className="font-heading font-bold text-dark-900 text-2xl mb-3 leading-snug">{destaque.title}</h2>
              <p className="text-steel-500 text-sm leading-relaxed mb-4">{destaque.desc}</p>
              <Link href={`/blog/${destaque.slug}`} className="btn btn-outline btn-sm">
                Ler artigo completo →
              </Link>
            </div>
          </div>

          {/* Grid de posts */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {resto.map((p) => (
              <article key={p.slug} className="card border-steel-100 hover:border-forest-100 hover:-translate-y-1 flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-xs font-semibold border rounded px-2.5 py-1 ${p.catColor}`}>
                    {p.cat}
                  </span>
                  <span className="text-[10px] text-steel-400">{p.leitura} leitura</span>
                </div>
                <span className="text-3xl mb-3">{p.emoji}</span>
                <h2 className="font-heading font-bold text-dark-900 text-base mb-2 leading-snug flex-1">{p.title}</h2>
                <p className="text-steel-500 text-xs leading-relaxed mb-4">{p.desc}</p>
                <div className="flex items-center justify-between pt-4 border-t border-steel-100">
                  <span className="text-[10px] text-steel-400">{p.data}</span>
                  <Link href={`/blog/${p.slug}`} className="text-xs font-semibold text-forest-500 hover:text-forest-400 transition-colors">
                    Ler →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
