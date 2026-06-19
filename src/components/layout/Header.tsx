"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown, ArrowRight, Phone } from "lucide-react";
import Image from "next/image";

const megaMenus = {
  Soluções: {
    cols: [
      {
        title: "Engenharia e Projetos",
        icon: "🏗️",
        items: [
          { label: "Projetos Técnicos",    href: "/servicos#engenharia", desc: "Estrutural, elétrico, hidráulico" },
          { label: "Gestão de Obras",       href: "/servicos#engenharia", desc: "Planejamento e fiscalização" },
          { label: "Consultoria Técnica",   href: "/servicos#engenharia", desc: "Laudos e pareceres" },
          { label: "Regularizações",        href: "/servicos#engenharia", desc: "Projetos e documentação" },
        ],
      },
      {
        title: "Segurança do Trabalho",
        icon: "⛑️",
        items: [
          { label: "PGR",              href: "/servicos#seguranca", desc: "Programa de Gerenciamento de Riscos" },
          { label: "LTCAT",            href: "/servicos#seguranca", desc: "Laudo Técnico Ambiental" },
          { label: "Laudos Técnicos",  href: "/servicos#seguranca", desc: "Insalubridade e periculosidade" },
          { label: "Treinamentos NR",  href: "/servicos#seguranca", desc: "Capacitações obrigatórias" },
        ],
      },
      {
        title: "Tecnologia e IA",
        icon: "⚙️",
        items: [
          { label: "Sistemas Web",       href: "/servicos#tecnologia", desc: "Aplicações sob medida" },
          { label: "Dashboards",         href: "/servicos#tecnologia", desc: "Indicadores em tempo real" },
          { label: "Agentes de IA",      href: "/servicos#tecnologia", desc: "Automação inteligente" },
          { label: "Soluções Digitais",  href: "/servicos#digital",    desc: "Sites e marketing" },
        ],
      },
    ],
    cta: { label: "Ver todos os serviços", href: "/servicos" },
  },
};

const navLinks = [
  { label: "Empresa",   href: "/sobre" },
  { label: "Soluções",  href: "/servicos", hasMega: true },
  { label: "Setores",   href: "/#setores" },
  { label: "Portfólio", href: "/portfolio" },
  { label: "Produtos",  href: "/produtos" },
  { label: "Blog",      href: "/blog" },
  { label: "Contato",   href: "/contato" },
];

export default function Header() {
  const [open, setOpen]           = useState(false);
  const [scrolled, setScrolled]   = useState(false);
  const [activeMega, setActiveMega] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const enter = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    if (label in megaMenus) setActiveMega(label);
  };
  const leave = () => {
    closeTimer.current = setTimeout(() => setActiveMega(null), 150);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-dark-950/98 backdrop-blur-xl shadow-[0_1px_0_0_rgba(255,255,255,0.05)]"
          : "bg-dark-950/95 backdrop-blur-lg"
      }`}
    >
      {/* Barra superior verde */}
      <div className="bg-forest-500 text-white text-xs py-2 text-center font-medium tracking-wide hidden md:block">
        <a
          href="https://wa.me/5517996782094"
          className="hover:text-forest-100 transition-colors inline-flex items-center gap-3"
        >
          <Phone size={12} />
          (17) 99678-2094 — Solicite um orçamento sem compromisso · Atendimento pelo WhatsApp
          <ArrowRight size={12} />
        </a>
      </div>

      <div className="container-xl">
        <div className="flex items-center justify-between h-20 md:h-24">

          {/* Logo */}
          <Link
            href="/"
            className="shrink-0 flex items-center"
            aria-label="Duarte Engenharia — Início"
          >
            <Image
              src="/logo.png"
              alt="Duarte Engenharia"
              width={280}
              height={84}
              priority
              quality={100}
              className="h-14 sm:h-16 lg:h-20 w-auto object-contain transition-all duration-300 ease-out hover:scale-[1.04] hover:brightness-110"
            />
          </Link>

          {/* Nav desktop */}
          <nav className="hidden lg:flex items-center gap-0.5">
            {navLinks.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => enter(item.label)}
                onMouseLeave={leave}
              >
                <Link
                  href={item.href}
                  className={`flex items-center gap-1 px-3.5 py-2 text-sm font-medium rounded-lg transition-colors duration-150 ${
                    activeMega === item.label
                      ? "text-white bg-white/8"
                      : "text-steel-300 hover:text-white hover:bg-white/6"
                  }`}
                >
                  {item.label}
                  {item.hasMega && (
                    <ChevronDown
                      size={13}
                      className={`transition-transform duration-200 ${
                        activeMega === item.label ? "rotate-180 text-forest-400" : ""
                      }`}
                    />
                  )}
                </Link>
              </div>
            ))}
          </nav>

          {/* CTAs desktop */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/contato"
              className="btn btn-ghost btn-sm text-steel-300 hover:text-white hover:bg-white/6"
            >
              Fale conosco
            </Link>
            <Link href="/proposta" className="btn btn-primary btn-sm px-5 py-2.5 text-sm font-bold">
              Solicitar Proposta
            </Link>
          </div>

          {/* Botão mobile */}
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden p-2 text-steel-300 hover:text-white transition-colors"
            aria-label="Menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mega menu */}
      {activeMega && activeMega in megaMenus && (
        <div
          className="hidden lg:block absolute top-full inset-x-0
                     bg-dark-950/98 backdrop-blur-xl border-t border-white/5 shadow-2xl"
          onMouseEnter={() => enter(activeMega)}
          onMouseLeave={leave}
        >
          <div className="container-xl py-8">
            <div className="grid grid-cols-3 gap-8">
              {megaMenus[activeMega as keyof typeof megaMenus].cols.map((col) => (
                <div key={col.title}>
                  <div className="flex items-center gap-2 mb-4 pb-3 border-b border-white/8">
                    <span className="text-lg">{col.icon}</span>
                    <span className="text-white font-heading font-semibold text-sm">{col.title}</span>
                  </div>
                  <ul className="space-y-1">
                    {col.items.map((it) => (
                      <li key={it.label}>
                        <Link
                          href={it.href}
                          onClick={() => setActiveMega(null)}
                          className="group flex items-start gap-3 px-3 py-2.5 rounded-lg hover:bg-forest-700/20 transition-colors"
                        >
                          <ArrowRight
                            size={14}
                            className="mt-0.5 text-forest-600/60 group-hover:text-forest-400 transition-colors shrink-0"
                          />
                          <div>
                            <div className="text-sm font-medium text-steel-200 group-hover:text-white transition-colors">
                              {it.label}
                            </div>
                            <div className="text-xs text-steel-500 mt-0.5">{it.desc}</div>
                          </div>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mt-6 pt-5 border-t border-white/6 flex items-center justify-between">
              <p className="text-steel-500 text-xs">
                Soluções integradas para cada necessidade da sua empresa.
              </p>
              <Link
                href={megaMenus[activeMega as keyof typeof megaMenus].cta.href}
                onClick={() => setActiveMega(null)}
                className="btn btn-outline btn-sm border-forest-600/30 text-forest-400
                           hover:bg-forest-600 hover:text-white hover:border-forest-600"
              >
                {megaMenus[activeMega as keyof typeof megaMenus].cta.label}
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Menu mobile */}
      {open && (
        <div className="lg:hidden bg-dark-950 border-t border-white/6 max-h-[80vh] overflow-y-auto scrollbar-hide">
          <div className="container-xl py-6 space-y-1">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between px-4 py-3 text-sm text-steel-300
                           hover:text-white hover:bg-forest-700/20 rounded-xl transition-colors"
              >
                {item.label}
                <ArrowRight size={14} className="text-steel-600" />
              </Link>
            ))}
            <div className="pt-4 grid grid-cols-2 gap-3 border-t border-white/6 mt-4">
              <Link
                href="/contato"
                onClick={() => setOpen(false)}
                className="btn btn-secondary btn-sm justify-center"
              >
                Fale conosco
              </Link>
              <Link
                href="/proposta"
                onClick={() => setOpen(false)}
                className="btn btn-primary btn-sm justify-center"
              >
                Proposta
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
