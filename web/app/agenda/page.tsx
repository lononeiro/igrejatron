'use client';

import { useState, useEffect } from 'react';
import Calendar from '@/components/calendar'; // Ajuste o caminho conforme sua estrutura
import { Plus, Users } from "lucide-react";
import Header from '@/components/header';
import Footer from '@/components/footer';

export default function AgendaPage() {
  // --- NOVA LÓGICA DE USUÁRIO ---
  const [userRole, setUserRole] = useState<'common' | 'admin' | null>(null);

  useEffect(() => {
    // Verifica no navegador se o usuário é admin ou comum
    const roleSalva = localStorage.getItem('userRole') as 'common' | 'admin';
    setUserRole(roleSalva || 'common'); 
  }, []);

  const isAdmin = userRole === 'admin';

  // --- SEUS EVENTOS PRESERVADOS ---
  const meusEventos = [
    // SEMANA 3 DO ADVENTO
    { 
      title: 'Missa - 4º Domingo do Advento', 
      date: '2025-12-21', 
      backgroundColor: '#1e3a8a', // Azul Principal
      textColor: '#ffffff'
    },
    { 
      title: 'Confissões Comunitárias', 
      date: '2025-12-22', 
      backgroundColor: '#6b21a8', // Roxo (Penitência)
      textColor: '#ffffff'
    },
    { 
      title: 'Terço dos Homens', 
      date: '2025-12-23', 
      backgroundColor: '#991b1b', // Vermelho (Devoção)
      textColor: '#ffffff'
    },

    // NATAL
    { 
      title: 'Missa do Galo (Vigília de Natal)', 
      date: '2025-12-24', 
      backgroundColor: '#d4af37', // Dourado (Solenidade)
      textColor: '#1e3a8a'
    },
    { 
      title: 'Missa de Natal (Nascimento do Senhor)', 
      date: '2025-12-25', 
      backgroundColor: '#d4af37', // Dourado
      textColor: '#1e3a8a'
    },

    // OITAVA DE NATAL E FIM DE ANO
    { 
      title: 'Celebração da Palavra', 
      date: '2025-12-27', 
      backgroundColor: '#1e40af', // Azul um pouco mais claro
      textColor: '#ffffff'
    },
    { 
      title: 'Missa da Sagrada Família', 
      date: '2025-12-28', 
      backgroundColor: '#1e3a8a', 
      textColor: '#ffffff'
    },
    { 
      title: 'Adoração ao Santíssimo (Ação de Graças)', 
      date: '2025-12-30', 
      backgroundColor: '#d4af37', 
      textColor: '#1e3a8a'
    },
    { 
      title: 'Missa de Ano Novo (Mãe de Deus)', 
      date: '2025-12-31', 
      backgroundColor: '#d4af37', 
      textColor: '#1e3a8a'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />

      <main className="flex flex-1 p-6 gap-6 flex-col md:flex-row max-w-7xl mx-auto w-full">
        {/* MENU LATERAL */}
        <aside className="w-full md:w-64 space-y-6">
          <div className="bg-white rounded-2xl shadow-sm p-5">
            
            {/* O BOTÃO SÓ APARECE SE FOR ADMIN */}
            {isAdmin && (
              <button className="w-full bg-[#1e3a8a] text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-blue-800 transition-all mb-6">
                <Plus size={20} /> Novo Evento
              </button>
            )}
            
            <div className="mt-6 space-y-2">
              <h3 className="text-xs font-black text-gray-400 uppercase mb-4">Filtros</h3>
              <button className="flex items-center gap-2 w-full p-2 rounded-lg bg-blue-50 text-[#1e3a8a] text-sm font-bold">
                <div className="w-2 h-2 rounded-full bg-[#d4af37]" /> Todos
              </button>
              <button className="flex items-center gap-2 w-full p-2 rounded-lg text-gray-500 text-sm hover:bg-gray-50">
                <Users size={16} /> Ministérios
              </button>
            </div>
          </div>
        </aside>

        {/* ÁREA DO COMPONENTE CALENDÁRIO */}
        <section className="flex-1 bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* canEdit passa a permissão para o calendário */}
          <Calendar eventos={meusEventos} canEdit={isAdmin} />
        </section>
      </main>
      <Footer />
    </div>
  );
}