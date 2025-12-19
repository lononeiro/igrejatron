import React from 'react';
import { Church } from "lucide-react";

export default function Header() {
  return (
    <header className="bg-white text-gray-800 shadow-sm border-b-2 border-[#d4af37] px-6 py-4 md:px-12 transition-all">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        
        {/* LOGO E TÍTULO */}
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="bg-[#fcf8e8] p-2 rounded-lg border border-[#d4af37]/30 transition-transform group-hover:scale-110">
            <Church className="text-[#d4af37]" size={26} />
          </div>
          <div className="flex flex-col">
            <h1 className="text-lg font-black tracking-tight uppercase leading-none text-gray-900 sm:block hidden">
              Portal da Fé
            </h1>
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#b8860b] font-bold sm:block hidden">
              Comunidade Cristã
            </span>
          </div>
        </div>

        {/* ÁREA DOS LINKS */}
        <nav className="flex items-center gap-8">
          <ul className="flex items-center gap-6 md:gap-10 text-xs font-bold uppercase tracking-widest text-gray-600">
            {/* LINKS CUSTOMIZÁVEIS */}
            <li className="hover:text-[#d4af37] transition-colors cursor-pointer">
              <a href="/">Início</a>
            </li>
            <li className="text-[#d4af37] relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-0.5 after:bg-[#d4af37]">
              <a href="/agenda">Agenda</a>
            </li>
            {/* FIM DOS LINKS */}
          </ul>

          {/* BOTÃO DE AÇÃO/PERFIL */}
          <div className="hidden md:block">
             <button className="border-2 border-[#d4af37] text-[#d4af37] hover:bg-[#d4af37] hover:text-white px-5 py-2 rounded-full text-xs font-black transition-all duration-300 uppercase tracking-tighter">
               Meu Perfil
             </button>
          </div>
        </nav>

      </div>
    </header>
  );
}