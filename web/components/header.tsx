'use client';

import React, { useState } from 'react';
import { Church, Menu, X, Users, BookOpen, Bell, Home, User } from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <>
      <header className="bg-white text-gray-800 shadow-sm border-b-2 border-[#d4af37] px-6 py-4 md:px-12 sticky top-0 z-50 transition-all">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          
          {/* BOTÃO HAMBÚRGUER (Aparece apenas no Celular) */}
          <button 
            onClick={toggleMenu}
            className="md:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition"
          >
            <Menu size={28} />
          </button>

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

          {/* ÁREA DOS LINKS (Desktop) */}
          <nav className="hidden md:flex items-center gap-8">
            <ul className="flex items-center gap-6 md:gap-10 text-xs font-bold uppercase tracking-widest text-gray-600">
              <li className="hover:text-[#d4af37] transition-colors cursor-pointer">
                <a href="/">Início</a>
              </li>
              <li className="hover:text-[#d4af37] transition-colors cursor-pointer">
                <a href="/agenda">Funcionários</a>
              </li>
              <li className="hover:text-[#d4af37] transition-colors cursor-pointer">
                <a href="/agenda">Catequese</a>
              </li>
              <li className="hover:text-[#d4af37] transition-colors cursor-pointer">
                <a href="/agenda">Avisos</a>
              </li>
            </ul>

            <div className="hidden md:block">
               <button className="border-2 border-[#d4af37] text-[#d4af37] hover:bg-[#d4af37] hover:text-white px-5 py-2 rounded-full text-xs font-black transition-all duration-300 uppercase tracking-tighter">
                 Meu Perfil
               </button>
            </div>
          </nav>
        </div>
      </header>

      {/* MENU LATERAL MOBILE (Aparece ao clicar no Hambúrguer) */}
      <div className={`fixed inset-0 z-[60] flex transition-opacity duration-300 ${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}>
        {/* Fundo Escurecido */}
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={toggleMenu}></div>
        
        {/* Painel Lateral */}
        <aside className={`relative w-72 bg-white h-full shadow-2xl transition-transform duration-300 transform ${isOpen ? "translate-x-0" : "-translate-x-full"} flex flex-col border-r-4 border-[#d4af37]`}>
          <div className="p-6 border-b flex justify-between items-center bg-gray-50">
            <span className="font-black text-[#1e3a8a] text-sm uppercase tracking-widest">Menu Principal</span>
            <button onClick={toggleMenu} className="p-2 text-gray-400 hover:text-red-500 transition">
              <X size={24} />
            </button>
          </div>

          <nav className="flex flex-col p-6 gap-2">
            <MobileLink href="/" icon={<Home size={20}/>} label="Início" onClick={toggleMenu} />
            <MobileLink href="/agenda" icon={<Users size={20}/>} label="Funcionários" onClick={toggleMenu} />
            <MobileLink href="/agenda" icon={<BookOpen size={20}/>} label="Catequese" onClick={toggleMenu} />
            <MobileLink href="/agenda" icon={<Bell size={20}/>} label="Avisos" onClick={toggleMenu} />
            
            <div className="mt-6 pt-6 border-t border-gray-100">
              <button className="w-full flex items-center gap-4 p-4 rounded-xl bg-[#d4af37] text-white font-black text-xs uppercase tracking-tighter shadow-md">
                <User size={20} /> Meu Perfil
              </button>
            </div>
          </nav>

          <div className="mt-auto p-6 text-center">
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Portal da Fé © 2025</span>
          </div>
        </aside>
      </div>
    </>
  );
}

// Subcomponente para os links do menu mobile
function MobileLink({ href, icon, label, onClick }: any) {
  return (
    <a 
      href={href} 
      onClick={onClick}
      className="flex items-center gap-4 p-4 rounded-xl text-gray-600 font-bold text-sm hover:bg-[#fcf8e8] hover:text-[#d4af37] transition-all"
    >
      <span className="text-[#d4af37]">{icon}</span>
      {label}
    </a>
  );
}