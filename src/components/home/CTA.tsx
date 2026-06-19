import Link from "next/link";
import { ArrowRight, MessageCircle, FileText } from "lucide-react";

export default function CTA() {
  return (
    <section className="relative overflow-hidden bg-dark-950 py-24">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(11,94,46,0.12),_transparent_70%)]" />
      <div className="absolute inset-0 bg-grid opacity-50" />

      {/* Linhas de luz verde */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-forest-600/50 to-transparent" />
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-forest-700/30 to-transparent" />

      <div className="container-xl relative text-center">
        <div className="max-w-2xl mx-auto">
          <span className="eyebrow mb-5 justify-center">Próximo passo</span>
          <h2 className="font-heading font-black text-white text-display-md mb-4 leading-tight">
            Pronto para transformar <br className="hidden md:block" />
            sua empresa?
          </h2>
          <p className="text-steel-400 text-lg leading-relaxed mb-10">
            Solicite uma proposta sem custo e sem compromisso. Analisamos sua necessidade e
            apresentamos a solução mais adequada em até 24 horas.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/proposta"
              className="btn btn-primary btn-xl font-bold shadow-glow-green"
            >
              <FileText size={20} />
              Solicitar Proposta Gratuita
              <ArrowRight size={18} />
            </Link>
            <a
              href="https://wa.me/5517996782094?text=Olá!%20Gostaria%20de%20conhecer%20as%20soluções%20da%20Duarte%20Engenharia."
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-xl border-green-600/30 hover:border-green-500/60 hover:bg-green-600/10"
            >
              <MessageCircle size={20} className="text-green-400" />
              Falar no WhatsApp
            </a>
          </div>

          {/* Micro sinais de confiança */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-xs text-steel-600">
            {["Resposta em até 24h", "Proposta sem custo", "Sem compromisso", "Atendimento personalizado"].map((t) => (
              <span key={t} className="flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-forest-500/60" />
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
