'use client';

import React from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';

interface Evento {
  title: string;
  date: string;
  backgroundColor?: string;
  textColor?: string;
}

interface CalendarProps {
  eventos: Evento[];
}

export default function Calendar({ eventos }: CalendarProps) {
  return (
    <div className="calendar-container bg-white p-4 rounded-xl">
      <FullCalendar
        plugins={[dayGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        locale="pt-br"
        headerToolbar={{
          left: 'prev,next today',
          center: 'title',
          right: 'dayGridMonth,dayGridWeek'
        }}
        events={eventos}
        height="auto"
        buttonText={{
          today: 'Hoje',
          month: 'Mês',
          week: 'Semana'
        }}
        eventClick={(info) => alert('Evento: ' + info.event.title)}
      />

      {/* Estilização focada no Azul e Dourado */}
      <style jsx global>{`
        .fc {
         --fc-border-color: #e5e7eb; --fc-button-bg-color: #1e3a8a; --fc-button-border-color: #1e3a8a;
          }
        
          .fc .fc-toolbar-title {
         color: #1e3a8a; font-weight: 800; text-transform: uppercase; font-size: 1.1rem;
          }
        
          .fc-event {
         border: none !important; cursor: pointer; padding: 2px;
          }
        
          .fc-day-today {
         background-color: #fefce8 !important;
          }
        
          .fc-button-active {
         background-color: #d4af37 !important; border-color: #d4af37 !important; 
         }
      `}</style>
    </div>
  );
}