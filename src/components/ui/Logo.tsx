import Link from "next/link";

interface LogoProps {
  variant?: "header" | "footer" | "full";
  className?: string;
}

/** Marca SVG inspirada na identidade visual oficial da Duarte Engenharia.
 *  Ícone: engrenagem metálica + capacete verde + circuito cerebral (IA).
 *  Tipografia: DUARTE ENGENHARIA com "IA" em estilo técnico/metálico.
 */
export function LogoIcon({ size = 40 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Duarte Engenharia ícone"
    >
      {/* ── Engrenagem metálica ── */}
      <circle cx="50" cy="55" r="30" fill="#3a3a3a" />
      <circle cx="50" cy="55" r="24" fill="#2D2D2D" />
      {/* Dentes da engrenagem */}
      {[0,30,60,90,120,150,180,210,240,270,300,330].map((angle, i) => {
        const rad = (angle * Math.PI) / 180;
        const x1 = 50 + 29 * Math.cos(rad);
        const y1 = 55 + 29 * Math.sin(rad);
        const x2 = 50 + 36 * Math.cos(rad);
        const y2 = 55 + 36 * Math.sin(rad);
        return (
          <line
            key={i}
            x1={x1} y1={y1} x2={x2} y2={y2}
            stroke="#4A4A4A" strokeWidth="5" strokeLinecap="round"
          />
        );
      })}
      {/* Círculo externo da engrenagem */}
      <circle cx="50" cy="55" r="36" fill="none" stroke="#4A4A4A" strokeWidth="2" />
      {/* Centro */}
      <circle cx="50" cy="55" r="7" fill="#3a3a3a" stroke="#555" strokeWidth="1.5" />

      {/* ── Circuito cerebral (IA) dentro da engrenagem ── */}
      {/* Hemisphere esquerdo */}
      <path
        d="M50 42 C41 42 36 48 36 55 C36 62 41 67 50 67"
        stroke="#0B5E2E" strokeWidth="2.5" fill="none" strokeLinecap="round"
      />
      {/* Hemisphere direito */}
      <path
        d="M50 42 C59 42 64 48 64 55 C64 62 59 67 50 67"
        stroke="#0B5E2E" strokeWidth="2.5" fill="none" strokeLinecap="round"
      />
      {/* Divisor central */}
      <line x1="50" y1="42" x2="50" y2="67" stroke="#0B5E2E" strokeWidth="1.5" />
      {/* Nós de circuito */}
      {[
        [43, 50], [43, 58], [57, 50], [57, 60],
        [50, 48], [50, 62],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="2" fill="#2E7D32" />
      ))}
      {/* Linhas de circuito */}
      <line x1="36" y1="50" x2="43" y2="50" stroke="#2E7D32" strokeWidth="1.2" />
      <line x1="36" y1="58" x2="43" y2="58" stroke="#2E7D32" strokeWidth="1.2" />
      <line x1="57" y1="50" x2="64" y2="50" stroke="#2E7D32" strokeWidth="1.2" />
      <line x1="57" y1="60" x2="64" y2="60" stroke="#2E7D32" strokeWidth="1.2" />

      {/* ── Capacete verde sobre a engrenagem ── */}
      {/* Aba do capacete */}
      <path
        d="M30 37 Q50 32 70 37"
        stroke="#0B5E2E" strokeWidth="3" fill="none" strokeLinecap="round"
      />
      {/* Corpo do capacete */}
      <path
        d="M32 37 Q32 18 50 16 Q68 18 68 37 Z"
        fill="#0B5E2E"
      />
      {/* Detalhe/brilho do capacete */}
      <path
        d="M38 30 Q44 22 52 20"
        stroke="#2E7D32" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.7"
      />
      {/* Aba inferior do capacete */}
      <rect x="28" y="35" width="44" height="4" rx="2" fill="#134E23" />
    </svg>
  );
}

export function LogoText({ light = false }: { light?: boolean }) {
  const titleColor = light ? "#ffffff" : "#0B5E2E";
  const subtitleColor = light ? "#A6A6A6" : "#4A4A4A";
  const iaColor = light ? "#9ca3af" : "#7A7A7A";

  return (
    <svg
      viewBox="0 0 240 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Duarte Engenharia"
      className="h-full w-auto"
    >
      {/* DUARTE */}
      <text
        x="0" y="28"
        fontFamily="Montserrat, sans-serif"
        fontWeight="900"
        fontSize="26"
        fill={titleColor}
        letterSpacing="-0.5"
      >
        DUARTE
      </text>
      {/* ENGENHAR */}
      <text
        x="0" y="46"
        fontFamily="Montserrat, sans-serif"
        fontWeight="900"
        fontSize="18"
        fill={titleColor}
        letterSpacing="0.5"
      >
        ENGENHAR
      </text>
      {/* IA — estilo metálico/técnico */}
      <text
        x="121" y="46"
        fontFamily="Montserrat, sans-serif"
        fontWeight="900"
        fontSize="18"
        fill={iaColor}
        letterSpacing="1"
      >
        IA
      </text>
      {/* Linha decorativa sob o texto */}
      <line x1="0" y1="50" x2="160" y2="50" stroke={titleColor} strokeWidth="1.2" opacity="0.3" />
    </svg>
  );
}

export function LogoTagline({ light = false }: { light?: boolean }) {
  const color = light ? "#7A7A7A" : "#4A4A4A";
  return (
    <p
      className="text-[9px] font-semibold tracking-[0.12em] uppercase leading-none mt-0.5"
      style={{ color }}
    >
      Segurança · Projetos · Sistemas · Automação
    </p>
  );
}

/** Versão compacta para o Header */
export function LogoHeader() {
  return (
    <Link href="/" className="flex items-center gap-3 group shrink-0" aria-label="Duarte Engenharia — Início">
      {/* Ícone */}
      <div className="shrink-0 group-hover:scale-105 transition-transform duration-300">
        <LogoIcon size={44} />
      </div>
      {/* Texto */}
      <div className="leading-none">
        <div className="flex items-baseline gap-0.5">
          <span className="font-heading font-black text-white text-lg tracking-tight leading-none">
            DUARTE
          </span>
        </div>
        <div className="flex items-baseline gap-0.5 mt-0.5">
          <span className="font-heading font-black text-white text-[11px] tracking-[0.08em] leading-none">
            ENGENHAR
          </span>
          <span className="font-heading font-black text-steel-400 text-[11px] tracking-[0.08em] leading-none">
            IA
          </span>
        </div>
        <div className="mt-1 h-px w-full bg-forest-600/40" />
        <p className="text-[8px] font-semibold text-steel-500 tracking-[0.1em] uppercase mt-1 leading-none">
          Seg. Trabalho · Projetos · IA
        </p>
      </div>
    </Link>
  );
}

/** Versão para o Footer */
export function LogoFooter() {
  return (
    <Link href="/" className="flex items-center gap-3 group w-fit" aria-label="Duarte Engenharia — Início">
      <div className="shrink-0 group-hover:scale-105 transition-transform duration-300">
        <LogoIcon size={48} />
      </div>
      <div className="leading-none">
        <div>
          <span className="font-heading font-black text-white text-xl tracking-tight">DUARTE</span>
        </div>
        <div className="mt-0.5">
          <span className="font-heading font-black text-white text-sm tracking-[0.06em]">ENGENHAR</span>
          <span className="font-heading font-black text-steel-400 text-sm tracking-[0.06em]">IA</span>
        </div>
        <div className="mt-1.5 h-px w-full bg-forest-600/40" />
        <p className="text-[9px] font-semibold text-steel-500 tracking-[0.1em] uppercase mt-1">
          Seg. Trabalho · Projetos · Sistemas · Automação
        </p>
      </div>
    </Link>
  );
}

export default LogoHeader;
