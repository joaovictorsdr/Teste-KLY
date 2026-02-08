
import React from 'react';
import { useNavigate } from 'react-router-dom';

const SyncStatus: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="max-w-3xl mx-auto flex flex-col items-center py-12 animate-in zoom-in-95 duration-500">
      <div className="bg-white dark:bg-slate-900 rounded-[40px] shadow-2xl border border-slate-200 dark:border-slate-800 p-8 md:p-16 w-full flex flex-col items-center text-center">
        {/* Logo KLY animado */}
        <div className="mb-12 relative flex items-center justify-center">
          <div className="w-24 h-24 border-4 border-slate-100 dark:border-slate-800 border-t-primary rounded-full animate-spin"></div>
          <div className="absolute flex items-center text-2xl font-black tracking-tighter select-none font-display">
            <span className="text-secondary dark:text-gray-100">KL</span>
            <span className="text-primary">Y</span>
          </div>
        </div>

        <h1 className="text-3xl font-black tracking-tight mb-2 font-display dark:text-white">
          Sincronizando Plataformas
        </h1>
        <p className="text-slate-500 dark:text-slate-400 text-base font-medium mb-12 max-w-sm">
          Aguarde enquanto consolidamos os dados de performance de suas contas.
        </p>

        {/* Tasks List */}
        <div className="w-full space-y-4">
          <div className="flex items-center gap-4 bg-slate-50 dark:bg-slate-800/50 px-6 py-5 rounded-3xl border border-slate-200 dark:border-slate-800">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
              <span className="material-symbols-outlined text-2xl fill-icon">check_circle</span>
            </div>
            <div className="flex flex-col text-left">
              <p className="text-slate-900 dark:text-white text-base font-bold leading-none mb-1">Meta Ads API</p>
              <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">Conectado</p>
            </div>
          </div>

          <div className="flex flex-col gap-3 bg-white dark:bg-slate-800 px-6 py-6 rounded-3xl border-2 border-primary/20 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <span className="material-symbols-outlined text-2xl animate-bounce">downloading</span>
              </div>
              <div className="flex flex-1 justify-between items-center">
                <div className="flex flex-col text-left">
                  <p className="text-slate-900 dark:text-white text-base font-bold leading-none mb-1">Importando Campanhas</p>
                  <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">Processando 1.242 registros</p>
                </div>
                <span className="text-primary text-xl font-black font-display">65%</span>
              </div>
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-3 mt-2 overflow-hidden">
              <div className="bg-primary h-full rounded-full transition-all duration-700" style={{ width: '65%' }}></div>
            </div>
          </div>
        </div>

        <button 
          onClick={() => navigate('/dashboard')}
          className="mt-12 flex items-center gap-3 px-8 py-4 text-xs font-bold text-slate-400 hover:text-primary rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-primary/20 transition-all group uppercase tracking-widest"
        >
          <span className="material-symbols-outlined text-lg">close_fullscreen</span>
          Continuar em segundo plano
        </button>
      </div>
    </div>
  );
};

export default SyncStatus;
