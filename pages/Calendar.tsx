
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Toast from '../components/Toast';

const Calendar: React.FC = () => {
  const navigate = useNavigate();
  const now = new Date();
  const [selectedDay, setSelectedDay] = useState<number | null>(now.getDate());
  const [view, setView] = useState<'month' | 'week' | 'list'>('month');
  const [currentMonth, setCurrentMonth] = useState(now.getMonth());
  const [currentYear, setCurrentYear] = useState(now.getFullYear());
  const [toast, setToast] = useState<{message: string, type: 'success' | 'info'} | null>(null);
  const [isApproving, setIsApproving] = useState(false);
  
  const months = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
  
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const weekDays = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(prev => prev - 1);
    } else {
      setCurrentMonth(prev => prev - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(prev => prev + 1);
    } else {
      setCurrentMonth(prev => prev + 1);
    }
  };

  const handleApprove = () => {
    setIsApproving(true);
    setTimeout(() => {
      setIsApproving(false);
      setToast({message: "Criativo aprovado e agendado com sucesso!", type: 'success'});
    }, 1500);
  };

  const handleRequestChange = () => {
    setToast({message: "Redirecionando para o gestor...", type: 'info'});
    setTimeout(() => {
      navigate('/support');
    }, 1000);
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 h-full animate-in fade-in duration-500 overflow-hidden">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      
      <div className="flex-1 flex flex-col min-w-0">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold font-display dark:text-white">Calendário de Conteúdo</h1>
            <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1.5 rounded-2xl ml-4">
              <button 
                onClick={() => setView('month')}
                className={`px-4 py-1.5 text-xs font-bold rounded-xl transition-all ${view === 'month' ? 'bg-white dark:bg-slate-700 shadow-sm text-primary' : 'text-slate-500 hover:text-slate-700'}`}
              >
                Mês
              </button>
              <button 
                onClick={() => setView('week')}
                className={`px-4 py-1.5 text-xs font-bold rounded-xl transition-all ${view === 'week' ? 'bg-white dark:bg-slate-700 shadow-sm text-primary' : 'text-slate-500 hover:text-slate-700'}`}
              >
                Semana
              </button>
              <button 
                onClick={() => setView('list')}
                className={`px-4 py-1.5 text-xs font-bold rounded-xl transition-all ${view === 'list' ? 'bg-white dark:bg-slate-700 shadow-sm text-primary' : 'text-slate-500 hover:text-slate-700'}`}
              >
                Lista
              </button>
            </div>
          </div>
          <div className="flex items-center gap-4 bg-white dark:bg-slate-900 px-4 py-2 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <button onClick={handlePrevMonth} className="p-1 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg text-slate-400 transition-colors">
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            <span className="text-sm font-bold font-display dark:text-white min-w-[140px] text-center">{months[currentMonth]} {currentYear}</span>
            <button onClick={handleNextMonth} className="p-1 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg text-slate-400 transition-colors">
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
        </header>

        {view === 'month' ? (
          <div className="flex-1 overflow-auto custom-scrollbar bg-white dark:bg-slate-900 rounded-[32px] border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="grid grid-cols-7 border-b border-slate-100 dark:border-slate-800">
              {weekDays.map(day => (
                <div key={day} className="py-4 text-center text-[10px] font-bold text-slate-400 uppercase tracking-widest">{day}</div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-px bg-slate-100 dark:bg-slate-800">
              {days.map(day => (
                <div 
                  key={day} 
                  onClick={() => setSelectedDay(day)}
                  className={`bg-white dark:bg-slate-950 min-h-[120px] p-3 transition-all cursor-pointer hover:bg-primary/5 group relative ${selectedDay === day ? 'ring-2 ring-primary ring-inset z-10 bg-primary/[0.02]' : ''}`}
                >
                  <span className={`text-sm font-bold ${day === now.getDate() && currentMonth === now.getMonth() ? 'text-primary' : 'text-slate-400 group-hover:text-slate-600'}`}>{day}</span>
                  {day % 5 === 0 && (
                    <div className="mt-2 p-2 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 border-l-4 border-emerald-500 overflow-hidden truncate">
                      <p className="text-[10px] font-bold leading-tight truncate">Campanha Ativa</p>
                    </div>
                  )}
                  {day % 7 === 0 && (
                    <div className="mt-2 p-2 rounded-lg bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-500 overflow-hidden truncate">
                      <p className="text-[10px] font-bold leading-tight italic truncate">Aprovação Pendente</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center bg-white dark:bg-slate-900 rounded-[32px] border border-slate-200 dark:border-slate-800">
            <div className="text-center p-8">
              <span className="material-symbols-outlined text-6xl text-slate-200 mb-4">construction</span>
              <p className="text-slate-500 italic">Visualização em desenvolvimento.</p>
            </div>
          </div>
        )}
      </div>

      <aside className="w-full lg:w-[420px] flex flex-col bg-white dark:bg-slate-900 rounded-[32px] border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden animate-in slide-in-from-right-8 duration-500">
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50/50 dark:bg-slate-800/50">
          <h2 className="font-bold text-lg font-display dark:text-white">Detalhes do Dia {selectedDay}</h2>
          <button onClick={() => setSelectedDay(null)} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl text-slate-400 transition-colors">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>
        
        {selectedDay ? (
          <div className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar">
            <div className="space-y-4">
              <div className="aspect-video w-full rounded-3xl bg-slate-100 dark:bg-slate-800 overflow-hidden relative group cursor-zoom-in" onClick={() => setToast({message: "Expandindo visualização do criativo...", type: 'info'})}>
                <img alt="Preview" className="w-full h-full object-cover transition-transform group-hover:scale-110" src={`https://picsum.photos/seed/${selectedDay}/600/400`} />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="material-symbols-outlined text-white text-5xl">fullscreen</span>
                </div>
              </div>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="font-bold text-xl font-display dark:text-white truncate">Anúncio de Performance - Dia {selectedDay}</h3>
                  <p className="text-sm text-slate-500">Meta Ads • Vídeo HD (9:16)</p>
                </div>
                <div className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-[10px] font-bold uppercase tracking-widest whitespace-nowrap">Aguardando</div>
              </div>
            </div>

            <div className="p-6 border border-slate-100 dark:border-slate-800 rounded-3xl bg-slate-50/50 dark:bg-slate-800/30">
              <h4 className="font-bold text-sm mb-4 dark:text-white flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-sm">history</span>
                Status do Fluxo
              </h4>
              <div className="space-y-4">
                <div className="flex gap-3 items-center">
                  <span className="material-symbols-outlined text-emerald-500 fill-icon">check_circle</span>
                  <p className="text-xs text-slate-600 dark:text-slate-400"><strong>Equipe:</strong> Criativo finalizado</p>
                </div>
                <div className="flex gap-3 items-center">
                  <span className="material-symbols-outlined text-amber-500 animate-pulse">radio_button_checked</span>
                  <p className="text-xs text-slate-600 dark:text-slate-400"><strong>Cliente:</strong> Aguardando sua revisão</p>
                </div>
              </div>
            </div>
            
            <div className="pt-4 flex flex-col gap-3">
              <button 
                onClick={handleApprove}
                disabled={isApproving}
                className="w-full py-4 bg-primary text-white font-bold rounded-2xl hover:bg-primary-hover shadow-lg shadow-primary/20 transition-all active:scale-95 flex items-center justify-center gap-2 disabled:opacity-70"
              >
                {isApproving ? <span className="animate-spin material-symbols-outlined">sync</span> : <span className="material-symbols-outlined">check</span>}
                {isApproving ? 'Processando...' : 'Aprovar e Publicar'}
              </button>
              <button 
                onClick={handleRequestChange} 
                className="w-full py-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-700 transition-all active:scale-95 flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined">edit_note</span>
                Solicitar Ajuste
              </button>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center p-12 text-center opacity-50">
             <span className="material-symbols-outlined text-6xl mb-4">calendar_today</span>
             <p className="text-sm font-bold">Selecione um dia para ver os detalhes da programação.</p>
          </div>
        )}
      </aside>
    </div>
  );
};

export default Calendar;
