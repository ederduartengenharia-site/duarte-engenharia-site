import { CheckCircle, Clock, Lock } from "lucide-react";

export const metadata = {
  title: "Solicitar Proposta",
  description: "Solicite uma proposta personalizada da Duarte Engenharia sem custo e sem compromisso.",
};

export default function PropostaPage() {
  return (
    <section className="min-h-screen bg-steel-50 pt-32 pb-20">
      <div className="container-xl max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <span className="eyebrow justify-center mb-3">Sem custo · Sem compromisso</span>
          <h1 className="font-heading font-black text-dark-900 text-display-md mb-3">
            Solicitar Proposta
          </h1>
          <p className="text-steel-500 text-lg max-w-xl mx-auto">
            Preencha o formulário e receba uma proposta personalizada em até 24 horas úteis.
          </p>
        </div>

        {/* Trust signals */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {[
            { icon: CheckCircle, label: "Proposta personalizada", desc: "Solução adaptada à sua realidade" },
            { icon: Clock, label: "Resposta em até 24h", desc: "Úteis após o envio" },
            { icon: Lock, label: "Dados protegidos", desc: "Informações confidenciais" },
          ].map((b) => (
            <div key={b.label} className="bg-white rounded-xl border border-steel-100 px-5 py-4 flex items-center gap-3">
              <b.icon size={18} className="text-forest-500 shrink-0" />
              <div>
                <p className="font-semibold text-dark-800 text-sm">{b.label}</p>
                <p className="text-steel-400 text-xs">{b.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Form */}
        <div className="card border-steel-100">
          <form className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-steel-500 mb-1.5">Nome completo *</label>
                <input type="text" required className="w-full border border-steel-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-forest-400 focus:ring-2 focus:ring-forest-400/20 transition-all" />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-steel-500 mb-1.5">Empresa</label>
                <input type="text" className="w-full border border-steel-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-forest-400 focus:ring-2 focus:ring-forest-400/20 transition-all" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-steel-500 mb-1.5">E-mail *</label>
                <input type="email" required className="w-full border border-steel-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-forest-400 focus:ring-2 focus:ring-forest-400/20 transition-all" />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-steel-500 mb-1.5">WhatsApp *</label>
                <input type="tel" required className="w-full border border-steel-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-forest-400 focus:ring-2 focus:ring-forest-400/20 transition-all" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-steel-500 mb-1.5">Área de interesse *</label>
              <select required className="w-full border border-steel-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-forest-400 focus:ring-2 focus:ring-forest-400/20 transition-all bg-white">
                <option value="">Selecione a principal área...</option>
                <option>Engenharia de Segurança do Trabalho (PGR / LTCAT / PCMSO / Laudos)</option>
                <option>Engenharia e Consultoria Técnica</option>
                <option>Dados, Automação e Inteligência Artificial</option>
                <option>Soluções Empresariais Digitais</option>
                <option>Produtos Digitais</option>
                <option>Solução Integrada (múltiplas áreas)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-steel-500 mb-1.5">Número de funcionários</label>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {["1–5", "6–20", "21–50", "51–100", "100+"].map((op) => (
                  <label key={op} className="flex items-center justify-center gap-2 p-2.5 rounded-lg border border-steel-200 hover:border-forest-400 cursor-pointer text-sm font-medium text-steel-600 has-[:checked]:bg-forest-50 has-[:checked]:border-forest-400 has-[:checked]:text-forest-600 transition-all">
                    <input type="radio" name="funcionarios" value={op} className="sr-only" />
                    {op}
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-steel-500 mb-1.5">Setor de atuação</label>
              <select className="w-full border border-steel-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-forest-400 focus:ring-2 focus:ring-forest-400/20 transition-all bg-white">
                <option value="">Selecione...</option>
                <option>Agronegócio</option>
                <option>Indústria</option>
                <option>Construção Civil</option>
                <option>Comércio</option>
                <option>Serviços</option>
                <option>Saúde</option>
                <option>Energia</option>
                <option>Outro</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-steel-500 mb-1.5">Descreva sua necessidade *</label>
              <textarea
                required
                rows={5}
                placeholder="Descreva com o máximo de detalhes possível o que você precisa. Quanto mais informações, mais precisa será nossa proposta."
                className="w-full border border-steel-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-forest-400 focus:ring-2 focus:ring-forest-400/20 transition-all resize-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-steel-500 mb-2">Preferência de retorno</label>
              <div className="flex flex-wrap gap-3">
                {["WhatsApp", "E-mail", "Ligação", "Tanto faz"].map((op) => (
                  <label key={op} className="flex items-center gap-2 text-sm text-steel-600 cursor-pointer group">
                    <input type="radio" name="retorno" value={op} className="w-4 h-4 accent-forest-500" />
                    {op}
                  </label>
                ))}
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-xl w-full justify-center font-bold shadow-glow-green">
              Enviar Solicitação de Proposta
            </button>
            <p className="text-xs text-center text-steel-400">
              Ao enviar, você concorda que entraremos em contato para apresentar a proposta. Sem spam, sem venda de dados.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
