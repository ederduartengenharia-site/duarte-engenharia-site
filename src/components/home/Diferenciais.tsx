import { Shield, Target, Users, Award, Clock, Layers } from "lucide-react";

const diferenciais = [
  {
    num: "01",
    icon: Layers,
    title: "Solução Completa em Uma Empresa",
    desc: "Engenharia, segurança do trabalho e tecnologia integradas. Você não precisa contratar três fornecedores diferentes para resolver o que a Duarte Engenharia entrega em conjunto.",
  },
  {
    num: "02",
    icon: Shield,
    title: "Responsabilidade Técnica com ART",
    desc: "Todos os projetos e documentos técnicos são elaborados por engenheiro habilitado, com emissão de ART e total respaldo legal perante o CREA e o MTE.",
  },
  {
    num: "03",
    icon: Target,
    title: "Foco em Resultado, Não em Processo",
    desc: "Não entregamos documentos por obrigação. Entregamos soluções que funcionam na prática — conformidade real, obras bem geridas, processos que rodam sozinhos.",
  },
  {
    num: "04",
    icon: Clock,
    title: "Agilidade Sem Abrir Mão da Qualidade",
    desc: "Processos estruturados e uso de tecnologia permitem entregas mais rápidas com o mesmo rigor técnico. Prazo cumprido é compromisso, não exceção.",
  },
  {
    num: "05",
    icon: Users,
    title: "Atendimento Personalizado",
    desc: "Cada empresa tem uma realidade diferente. Não aplicamos pacotes genéricos — desenvolvemos a solução a partir do diagnóstico específico do seu negócio.",
  },
  {
    num: "06",
    icon: Award,
    title: "Suporte Após a Entrega",
    desc: "O trabalho não termina na entrega do documento ou sistema. Acompanhamos a implementação e oferecemos suporte contínuo para garantir os resultados.",
  },
];

export default function Diferenciais() {
  return (
    <section className="section bg-steel-50 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(11,94,46,0.05),_transparent_60%)]" />

      <div className="container-xl relative">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
          <div className="max-w-xl">
            <span className="eyebrow mb-4">Por que nos escolher</span>
            <h2 className="font-heading font-black text-steel-800 text-display-sm">
              O que nos torna <br />
              <span className="text-gradient">diferentes</span>
            </h2>
          </div>
          <p className="text-steel-500 max-w-sm text-sm leading-relaxed lg:text-right">
            Uma empresa criada para resolver o que especialistas isolados não conseguem:
            engenharia, segurança e tecnologia trabalhando juntos pelo resultado do cliente.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {diferenciais.map((d) => (
            <div key={d.num} className="card group hover:border-forest-200 hover:-translate-y-1">
              <div className="flex items-start justify-between mb-5">
                <div className="w-11 h-11 rounded-xl bg-steel-800 group-hover:bg-forest-600
                                flex items-center justify-center transition-colors duration-300">
                  <d.icon size={20} className="text-forest-400 group-hover:text-white transition-colors" />
                </div>
                <span className="num-badge">{d.num}</span>
              </div>
              <h3 className="font-heading font-bold text-steel-800 text-lg mb-2.5 leading-snug">
                {d.title}
              </h3>
              <p className="text-steel-500 text-sm leading-relaxed">{d.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
