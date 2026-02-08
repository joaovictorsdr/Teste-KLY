
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Toast from '../components/Toast';

const Strategy: React.FC = () => {
  const navigate = useNavigate();
  const [toast, setToast] = useState<{message: string, type: 'success' | 'info'} | null>(null);
  const [exporting, setExporting] = useState<'pdf' | 'link' | null>(null);
  const currentYear = new Date().getFullYear();

  const handleExportPDF = () => {
    setExporting('pdf');
    setTimeout(() => {
      setExporting(null);
      setToast({message: "Plano Estratégico exportado em PDF com sucesso!", type: 'success'});
    }, 2500);
  };

  const handleCopyLink = () => {
    setExporting('link');
    const currentUrl = window.location.href;
    navigator.clipboard.writeText(currentUrl).then(() => {
      setTimeout(() => {
        setExporting(null);
        setToast({message: "Link de visualização copiado para a área de transferência!", type: 'success'});
      }, 800);
    });
  };

  return (
    <div className="space-y-12 animate-in fade-in duration-700 pb-20">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 text-[10px] font-bold uppercase tracking-widest border border-emerald-200">Estratégia Aprovada</span>
          </div>
          <h1 className="text-4xl font-display font-extrabold text-slate-900 dark:text-white leading-tight">Plano Estratégico <br/> <span className="text-primary">—</span> Cliente {currentYear}</h1>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={handleExportPDF} 
            disabled={!!exporting}
            className="flex items-center gap-3 px-6 py-3.5 text-sm font-bold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl hover:bg-slate-50 transition-all shadow-sm active:scale-95 disabled:opacity-50 min-w-[130px]"
          >
            {exporting === 'pdf' ? <span className="animate-spin material-symbols-outlined text-[18px]">sync</span> : <span className="material-symbols-outlined text-[18px]">download</span>}
            {exporting === 'pdf' ? 'Exportando' : 'PDF'}
          </button>
          <button 
            onClick={handleCopyLink} 
            disabled={!!exporting}
            className="flex items-center gap-3 px-6 py-3.5 text-sm font-bold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl hover:bg-slate-50 transition-all shadow-sm active:scale-95 disabled:opacity-50 min-w-[130px]"
          >
            {exporting === 'link' ? <span className="animate-spin material-symbols-outlined text-[18px]">sync</span> : <span className="material-symbols-outlined text-[18px]">share</span>}
            {exporting === 'link' ? 'Copiando' : 'Link'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-10 rounded-[40px] shadow-sm relative overflow-hidden">
            <div className="flex items-center gap-4 mb-10">
              <div className="p-3 bg-primary/10 text-primary rounded-2xl">
                <span className="material-symbols-outlined fill-icon text-[24px]">description</span>
              </div>
              <h2 className="text-2xl font-display font-bold dark:text-white">Escopo e Metas</h2>
            </div>
            <div className="space-y-8">
              <p className="text-lg leading-relaxed text-slate-600 dark:text-slate-300">
                O foco central para este ciclo será a <strong className="text-primary">escala de leads qualificados</strong> com uma meta de redução de 15% no CPA através de criativos dinâmicos.
              </p>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="p-8 bg-slate-50 dark:bg-slate-800/50 rounded-3xl border border-slate-100 dark:border-slate-800 cursor-default group hover:border-primary/20 transition-all" onClick={() => setToast({message: "KPIs baseados no histórico dos últimos 6 meses.", type: 'info'})}>
                  <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-6 group-hover:text-primary transition-colors">KPIs Chave</h3>
                  <ul className="space-y-4">
                    {['Aumento de 20% em ROI', 'CAC < R$ 45,00', '1.200 leads/mês'].map((kpi, i) => (
                      <li key={i} className="flex items-center gap-3 font-bold text-slate-700 dark:text-slate-300">
                        <span className="size-2 rounded-full bg-primary"></span> {kpi}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="p-8 bg-primary/5 rounded-3xl border border-primary/10 cursor-default group hover:bg-primary/10 transition-all" onClick={() => setToast({message: "84% das tarefas desta estratégia já foram concluídas.", type: 'success'})}>
                  <h3 className="text-[10px] font-bold uppercase tracking-widest text-primary mb-6">Status Geral</h3>
                  <div className="flex items-center gap-4">
                    <span className="text-4xl font-black text-primary font-display group-hover:scale-110 transition-transform">84%</span>
                    <p className="text-xs text-slate-500 font-medium">Do planejamento já está em execução pela equipe.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        <div className="lg:col-span-1">
          <section className="bg-secondary dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-10 rounded-[40px] shadow-2xl text-white h-full relative group">
            <h2 className="text-xl font-display font-bold mb-10">Canais e Investimento</h2>
            <div className="space-y-10">
              {[
                { name: 'Google Search', val: '45%', color: 'bg-primary' },
                { name: 'Meta Advantage+', val: '35%', color: 'bg-blue-400' },
                { name: 'TikTok Ads', val: '20%', color: 'bg-emerald-400' },
              ].map(c => (
                <div key={c.name} className="group cursor-help" onClick={() => setToast({message: `Distribuição de budget para ${c.name}: ${c.val}`, type: 'info'})}>
                  <div className="flex justify-between items-center mb-3">
                    <span className="font-bold text-sm group-hover:text-primary transition-colors">{c.name}</span>
                    <span className="text-xs font-bold bg-white/10 px-3 py-1 rounded-full">{c.val}</span>
                  </div>
                  <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                    <div className={`${c.color} h-full transition-all duration-1000 group-hover:brightness-125`} style={{width: c.val}}></div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-16 p-6 bg-white/5 rounded-3xl border border-white/10">
              <p className="text-[10px] uppercase font-bold text-white/40 mb-2 text-center">Precisa de ajustes?</p>
              <button 
                onClick={() => navigate('/support')}
                className="w-full py-4 bg-white text-secondary font-bold rounded-2xl hover:bg-slate-100 transition-all active:scale-95 shadow-xl"
              >
                Falar com Gestor
              </button>
            </div>
            <span className="material-symbols-outlined absolute -right-6 -bottom-6 text-[150px] text-white/5 pointer-events-none group-hover:rotate-12 transition-transform">rocket_launch</span>
          </section>
        </div>
      </div>

      <div className="fixed bottom-10 right-10 z-[60]">
        <button 
          onClick={() => navigate('/support')}
          className="group flex items-center gap-4 bg-primary hover:bg-primary-hover text-white px-8 py-5 rounded-[24px] shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 font-bold"
        >
          <span className="material-symbols-outlined fill-icon text-[24px] group-hover:rotate-12 transition-transform">quick_phrases</span>
          Enviar Feedback Rápido
        </button>
      </div>
    </div>
  );
};

export default Strategy;
