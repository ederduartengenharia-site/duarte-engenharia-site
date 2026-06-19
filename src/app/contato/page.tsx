import { Mail, Phone, MapPin, MessageCircle, Clock } from "lucide-react";

export const metadata = {
  title: "Contato",
  description: "Entre em contato com a Duarte Engenharia.",
};

export default function ContatoPage() {
  return (
    <>
      <section className="relative bg-dark-950 pt-36 pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-dark-950" />
        <div className="container-xl relative text-center">
          <span className="eyebrow mb-4 justify-center">Fale conosco</span>
          <h1 className="font-heading font-black text-white text-display-md mb-4">
            Contato
          </h1>
          <p className="text-steel-400 text-lg max-w-xl mx-auto leading-relaxed">
            Estamos prontos para entender sua necessidade e apresentar a solução mais adequada para sua empresa.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container-xl grid lg:grid-cols-5 gap-12">
          {/* Info sidebar */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h2 className="font-heading font-bold text-dark-900 text-xl mb-5">Canais de atendimento</h2>
              <div className="space-y-3">
                {[
                  { icon: Phone, label: "WhatsApp", value: "(17) 99678-2094", href: "https://wa.me/5517996782094", note: "Resposta rápida" },
                  { icon: Mail, label: "E-mail", value: "engenheiro@duartengenharia.net.br", href: "mailto:engenheiro@duartengenharia.net.br", note: null },
                  { icon: MapPin, label: "Localização", value: "Brasil — Atendimento remoto e presencial", href: "#", note: null },
                  { icon: Clock, label: "Horário", value: "Seg – Sex: 8h às 18h", href: "#", note: null },
                ].map((c) => (
                  <a key={c.label} href={c.href} className="flex items-center gap-4 p-4 rounded-xl border border-steel-100 hover:border-forest-200 hover:shadow-card-hover transition-all group">
                    <div className="w-10 h-10 bg-dark-900 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-forest-600 transition-colors">
                      <c.icon size={18} className="text-forest-400 group-hover:text-white transition-colors" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-steel-400">{c.label}</p>
                      <p className="text-dark-800 font-medium text-sm truncate">{c.value}</p>
                    </div>
                    {c.note && (
                      <span className="text-[10px] font-semibold text-green-600 bg-green-50 border border-green-100 px-2 py-0.5 rounded-full shrink-0">
                        {c.note}
                      </span>
                    )}
                  </a>
                ))}
              </div>
            </div>

            <a
              href="https://wa.me/5517996782094"
              target="_blank"
              rel="noopener noreferrer"
              className="btn bg-green-500 hover:bg-green-600 text-white btn-lg w-full justify-center font-bold transition-colors"
            >
              <MessageCircle size={20} />
              Iniciar conversa no WhatsApp
            </a>

            <div className="rounded-2xl bg-forest-50 border border-forest-100 p-5">
              <p className="text-sm font-semibold text-dark-800 mb-1">Resposta garantida</p>
              <p className="text-xs text-steel-500 leading-relaxed">
                Todas as mensagens recebidas são respondidas em até 24 horas úteis com uma análise inicial da sua necessidade.
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <div className="card border-steel-100">
              <div className="mb-6">
                <h3 className="font-heading font-bold text-dark-900 text-xl">Envie uma mensagem</h3>
                <p className="text-steel-500 text-sm mt-1">Preencha o formulário e retornaremos em breve.</p>
              </div>
              <form className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-steel-500 mb-1.5">Nome *</label>
                    <input type="text" required placeholder="Seu nome completo" className="w-full border border-steel-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-forest-400 focus:ring-2 focus:ring-forest-400/20 transition-all" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-steel-500 mb-1.5">Empresa</label>
                    <input type="text" placeholder="Nome da empresa" className="w-full border border-steel-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-forest-400 focus:ring-2 focus:ring-forest-400/20 transition-all" />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-steel-500 mb-1.5">E-mail *</label>
                    <input type="email" required placeholder="seu@email.com" className="w-full border border-steel-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-forest-400 focus:ring-2 focus:ring-forest-400/20 transition-all" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-steel-500 mb-1.5">WhatsApp</label>
                    <input type="tel" placeholder="(00) 00000-0000" className="w-full border border-steel-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-forest-400 focus:ring-2 focus:ring-forest-400/20 transition-all" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-steel-500 mb-1.5">Área de interesse *</label>
                  <select required className="w-full border border-steel-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-forest-400 focus:ring-2 focus:ring-forest-400/20 transition-all bg-white">
                    <option value="">Selecione...</option>
                    <option>Engenharia e Projetos</option>
                    <option>Segurança do Trabalho</option>
                    <option>Tecnologia e Automação</option>
                    <option>Soluções Digitais</option>
                    <option>Produtos Digitais</option>
                    <option>Outros</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-steel-500 mb-1.5">Mensagem *</label>
                  <textarea required rows={5} placeholder="Descreva brevemente o que você precisa..." className="w-full border border-steel-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-forest-400 focus:ring-2 focus:ring-forest-400/20 transition-all resize-none" />
                </div>
                <button type="submit" className="btn btn-primary btn-lg w-full justify-center font-bold">
                  Enviar Mensagem
                </button>
                <p className="text-xs text-center text-steel-400">
                  Seus dados são confidenciais e não serão compartilhados com terceiros.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
