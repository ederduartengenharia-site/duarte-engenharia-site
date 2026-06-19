import Link from "next/link";
import { Mail, Phone, MapPin, Instagram, Linkedin, Youtube, ArrowUpRight } from "lucide-react";
import Image from "next/image";

const links = {
  Soluções: [
    { label: "Engenharia e Projetos",   href: "/servicos#engenharia" },
    { label: "Segurança do Trabalho",   href: "/servicos#seguranca" },
    { label: "Sistemas e Automação",    href: "/servicos#tecnologia" },
    { label: "Soluções Digitais",       href: "/servicos#digital" },
    { label: "Produtos Digitais",       href: "/produtos" },
  ],
  Empresa: [
    { label: "Quem Somos",             href: "/sobre" },
    { label: "Portfólio",              href: "/portfolio" },
    { label: "Blog Técnico",           href: "/blog" },
    { label: "Perguntas Frequentes",   href: "/faq" },
  ],
  Contato: [
    { label: "Solicitar Proposta",     href: "/proposta" },
    { label: "Fale Conosco",          href: "/contato" },
    { label: "WhatsApp",               href: "https://wa.me/5517996782094" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-dark-950 border-t border-white/[0.05]">
      <div className="container-xl py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">

          {/* Marca */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block mb-5" aria-label="Duarte Engenharia — Início">
              <Image
                src="/logo.png"
                alt="Duarte Engenharia"
                width={280}
                height={84}
                quality={100}
                className="h-16 w-auto object-contain transition-all duration-300 ease-out hover:scale-[1.03] hover:brightness-110"
              />
            </Link>

            <p className="text-steel-500 text-sm leading-relaxed mb-6 max-w-xs">
              Unimos Engenharia, Segurança do Trabalho, Sistemas e Inteligência Artificial em soluções integradas que transformam empresas.
            </p>

            <div className="space-y-2.5 text-sm mb-8">
              <a
                href="https://wa.me/5517996782094"
                className="flex items-center gap-3 text-steel-400 hover:text-white transition-colors group"
              >
                <Phone size={14} className="text-forest-500 shrink-0" />
                <span>(17) 99678-2094</span>
                <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
              <a
                href="mailto:engenheiro@duartengenharia.net.br"
                className="flex items-center gap-3 text-steel-400 hover:text-white transition-colors"
              >
                <Mail size={14} className="text-forest-500 shrink-0" />
                <span>engenheiro@duartengenharia.net.br</span>
              </a>
              <span className="flex items-center gap-3 text-steel-400">
                <MapPin size={14} className="text-forest-500 shrink-0" />
                <span>Brasil</span>
              </span>
            </div>

            <div className="flex gap-2">
              {[
                { icon: Instagram, href: "#", label: "Instagram" },
                { icon: Linkedin,  href: "#", label: "LinkedIn" },
                { icon: Youtube,   href: "#", label: "YouTube" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-8 h-8 rounded-lg bg-white/[0.06] hover:bg-forest-600
                             flex items-center justify-center text-steel-400 hover:text-white
                             transition-all duration-200"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([group, items]) => (
            <div key={group}>
              <p className="text-white font-heading font-semibold text-sm mb-4">{group}</p>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-steel-500 hover:text-forest-300 text-sm transition-colors
                                 inline-flex items-center gap-1 group"
                    >
                      {item.label}
                      {item.href.startsWith("https") && (
                        <ArrowUpRight
                          size={11}
                          className="opacity-0 group-hover:opacity-60 transition-opacity"
                        />
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Barra inferior */}
      <div className="border-t border-white/[0.05]">
        <div className="container-xl py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-steel-600">
          <p>© {new Date().getFullYear()} Duarte Engenharia. Todos os direitos reservados.</p>
          <p className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-forest-500 animate-pulse" />
            Desenvolvido com tecnologia pela própria Duarte Engenharia
          </p>
        </div>
      </div>
    </footer>
  );
}
