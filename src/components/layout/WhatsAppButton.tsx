"use client";

import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/5517996782094?text=Olá!%20Gostaria%20de%20conhecer%20as%20soluções%20da%20Duarte%20Engenharia."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Fale conosco pelo WhatsApp"
      className="fixed bottom-6 right-6 z-50 group flex items-center gap-0 hover:gap-3 overflow-hidden rounded-full transition-all duration-300 shadow-2xl hover:shadow-[0_0_30px_-5px_rgba(34,197,94,0.5)]"
    >
      <div className="bg-green-500 group-hover:bg-green-600 p-4 rounded-full transition-colors duration-300 flex items-center justify-center shrink-0">
        <MessageCircle size={24} className="text-white" />
      </div>
      <div className="max-w-0 group-hover:max-w-[160px] overflow-hidden transition-all duration-300">
        <span className="bg-green-500 text-white text-sm font-semibold pr-4 whitespace-nowrap block">
          Falar no WhatsApp
        </span>
      </div>
    </a>
  );
}
