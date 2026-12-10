import React from 'react';
import { motion } from 'motion/react';

const QUICK_LINKS = [
  { label: 'Origem', href: '#origem' },
  { label: 'Grãos', href: '#graos' },
  { label: 'Guia de Preparo', href: '#preparo' },
  { label: 'Assinatura', href: '#assinatura' },
];

export const Footer: React.FC = () => {
  const handleScroll = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="relative overflow-hidden bg-[#1F1713] text-[#F7F3EE] border-t border-[#F7F3EE]/10 py-16 sm:py-20">
      {/* Subtle dawn horizon glow along bottom edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 w-[780px] h-[220px] rounded-full bg-radial from-[#C25934]/18 via-[#D99B52]/6 to-transparent blur-3xl"
      />

      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#F7F3EE]/12 items-center"
        >
          {/* Editorial Closing Statement */}
          <div className="md:col-span-6 space-y-4">
            <span className="font-serif text-xl font-semibold tracking-[0.14em] uppercase text-[#D99B52]">
              AURORA TORREFAÇÃO
            </span>
            <p className="font-serif italic text-2xl sm:text-3xl text-[#F7F3EE] leading-snug max-w-md">
              “Do Cerrado Mineiro à xícara, cada grão conta uma história.”
            </p>
            <p className="text-xs text-[#EFE8DF]/65">
              Patrocínio & Alto Paranaíba · Minas Gerais, Brasil
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#D99B52]">
              Navegação
            </p>
            <ul className="space-y-2 text-sm text-[#EFE8DF]/80">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleScroll(e, link.href)}
                    className="inline-block hover:text-[#F7F3EE] hover:translate-x-1 transition-all duration-150"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Fictitious Controlled Origin SVG Seal with interactive hover glow */}
          <div className="md:col-span-3 flex md:justify-end">
            <motion.div
              whileHover={{ scale: 1.03, borderColor: 'rgba(217,155,82,0.45)' }}
              transition={{ duration: 0.2 }}
              className="group inline-flex items-center gap-4 p-4 rounded-2xl bg-[#291E19] border border-[#F7F3EE]/12 transition-shadow hover:shadow-[0_12px_30px_-14px_rgba(217,155,82,0.35)]"
            >
              <svg
                width="64"
                height="64"
                viewBox="0 0 80 80"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-label="Selo de Origem Controlada Cerrado Mineiro"
              >
                <motion.circle
                  cx="40"
                  cy="40"
                  r="36"
                  stroke="#D99B52"
                  strokeWidth="1.2"
                  strokeDasharray="3 3"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
                  style={{ transformOrigin: '40px 40px' }}
                />
                <circle
                  cx="40"
                  cy="40"
                  r="28"
                  stroke="#F7F3EE"
                  strokeOpacity="0.35"
                  strokeWidth="1"
                />
                <path
                  d="M24 44 C32 36, 48 36, 56 44"
                  stroke="#C25934"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <g transform="translate(40 31) rotate(-18)">
                  <ellipse cx="0" cy="0" rx="6.5" ry="9" fill="#D99B52" />
                  <path
                    d="M0 -7.5 C-2 -2, 2 2, 0 7.5"
                    stroke="#1F1713"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                </g>
                <text
                  x="40"
                  y="56"
                  textAnchor="middle"
                  fill="#F7F3EE"
                  fontSize="6.5"
                  fontFamily="IBM Plex Mono, monospace"
                  letterSpacing="1.2"
                >
                  ALT. 1200M
                </text>
              </svg>
              <div className="space-y-0.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#D99B52]">
                  Origem Controlada
                </p>
                <p className="text-xs font-medium text-[#F7F3EE]">
                  Cerrado Mineiro
                </p>
                <p className="text-[11px] text-[#EFE8DF]/65">
                  Rastreabilidade de Lote
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#EFE8DF]/55">
          <p>
            © 2026 Aurora Torrefação — Cafés de Altitude. Todos os direitos
            reservados.
          </p>
          <p>Projeto editorial autoral · Cafés Especiais de Minas Gerais</p>
        </div>
      </div>
    </footer>
  );
};
