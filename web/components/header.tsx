'use client';

import React, { useEffect, useState } from 'react';
import { Church, Menu, X, Users, BookOpen, Bell, Home, User, LogOut } from "lucide-react";
import { useRouter } from 'next/navigation';

export default function Header() {
  const router = useRouter();

  const [isOpen, setIsOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    setIsAuthenticated(!!token);
  }, []);

  function handleLogout() {
    localStorage.removeItem('token');
    setIsAuthenticated(false);
    setIsDropdownOpen(false);
    router.push('/login');
  }

  return (
    <>
      <header className="bg-white text-gray-800 shadow-sm border-b-2 border-[#d4af37] px-6 py-4 md:px-12 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center">

          {/* BOTÃO HAMBÚRGUER */}
          <button
            onClick={() => setIsOpen(true)}
            className="md:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
          >
            <Menu size={28} />
          </button>

          {/* LOGO */}
          <div
            onClick={() => router.push('/')}
            className="flex items-center gap-3 cursor-pointer"
          >
            <div className="bg-[#fcf8e8] p-2 rounded-lg border border-[#d4af37]/30">
              <Church className="text-[#d4af37]" size={26} />
            </div>
            <div className="hidden sm:flex flex-col">
              <h1 className="text-lg font-black uppercase">Portal da Fé</h1>
              <span className="text-[10px] tracking-widest text-[#b8860b] font-bold">
                Comunidade Cristã
              </span>
            </div>
          </div>

          {/* MENU DESKTOP */}
          <nav className="hidden md:flex items-center gap-8">
            <ul className="flex gap-8 text-xs font-bold uppercase tracking-widest text-gray-600">
              <li><a href="/">Início</a></li>
              <li><a href="/agenda">Funcionários</a></li>
              <li><a href="/agenda">Catequese</a></li>
              <li><a href="/agenda">Avisos</a></li>
            </ul>

            {/* PERFIL (SÓ LOGADO) */}
            {isAuthenticated && (
              <div className="relative">
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="border-2 border-[#d4af37] text-[#d4af37] px-5 py-2 rounded-full text-xs font-black uppercase hover:bg-[#d4af37] hover:text-white"
                >
                  Meu Perfil
                </button>

                {isDropdownOpen && (
                  <div className="absolute right-0 mt-3 w-44 bg-white border rounded-xl shadow-lg overflow-hidden z-50">
                    <button
                      onClick={() => router.push('/perfil')}
                      className="w-full flex items-center gap-2 px-4 py-3 text-sm hover:bg-gray-100"
                    >
                      <User size={16} /> Ver perfil
                    </button>

                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2 px-4 py-3 text-sm text-red-600 hover:bg-red-50"
                    >
                      <LogOut size={16} /> Sair
                    </button>
                  </div>
                )}
              </div>
            )}
          </nav>
        </div>
      </header>

      {/* MENU MOBILE */}
      <div className={`fixed inset-0 z-[60] ${isOpen ? 'block' : 'hidden'}`}>
        <div className="absolute inset-0 bg-black/40" onClick={() => setIsOpen(false)} />

        <aside className="relative w-72 bg-white h-full shadow-2xl border-r-4 border-[#d4af37]">
          <div className="p-6 flex justify-between items-center border-b">
            <span className="font-black uppercase text-sm">Menu</span>
            <button onClick={() => setIsOpen(false)}>
              <X />
            </button>
          </div>

          <nav className="p-6 flex flex-col gap-2">
            <MobileLink href="/" label="Início" icon={<Home />} />
            <MobileLink href="/agenda" label="Funcionários" icon={<Users />} />
            <MobileLink href="/agenda" label="Catequese" icon={<BookOpen />} />
            <MobileLink href="/agenda" label="Avisos" icon={<Bell />} />

            {isAuthenticated && (
              <div className="mt-6 border-t pt-4">
                <button
                  onClick={() => router.push('/perfil')}
                  className="w-full flex items-center gap-3 p-3 rounded-lg bg-[#d4af37] text-white font-bold"
                >
                  <User size={18} /> Ver perfil
                </button>

                <button
                  onClick={handleLogout}
                  className="mt-3 w-full flex items-center gap-3 p-3 rounded-lg border border-red-500 text-red-600 font-bold"
                >
                  <LogOut size={18} /> Sair
                </button>
              </div>
            )}
          </nav>
        </aside>
      </div>
    </>
  );
}

function MobileLink({ href, icon, label }: any) {
  return (
    <a
      href={href}
      className="flex items-center gap-3 p-3 rounded-lg hover:bg-[#fcf8e8] font-bold text-gray-600"
    >
      <span className="text-[#d4af37]">{icon}</span>
      {label}
    </a>
  );
}
