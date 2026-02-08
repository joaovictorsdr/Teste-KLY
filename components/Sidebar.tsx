
import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

const Sidebar: React.FC = () => {
  const navigate = useNavigate();
  const navItems = [
    { name: 'Dashboard', icon: 'grid_view', path: '/dashboard' },
    { name: 'Relatórios', icon: 'bar_chart', path: '/reports' },
    { name: 'Estratégia', icon: 'strategy', path: '/strategy' },
    { name: 'Calendário', icon: 'calendar_month', path: '/calendar' },
    { name: 'Configurações', icon: 'settings', path: '/settings' },
  ];

  return (
    <aside className="hidden lg:flex flex-col w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 transition-colors">
      <div className="p-8 cursor-pointer group" onClick={() => navigate('/dashboard')}>
        <div className="flex items-center">
          <div className="text-3xl font-black tracking-tighter select-none font-display group-hover:scale-105 transition-transform origin-left">
            <span className="text-secondary dark:text-gray-100">KL</span>
            <span className="text-primary">Y</span>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-4 mt-4 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-2xl transition-all ${
                isActive
                  ? 'bg-primary/10 text-primary font-bold shadow-sm'
                  : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900'
              }`
            }
          >
            <span className={`material-symbols-outlined text-[22px] ${location.pathname === item.path ? 'fill-icon' : ''}`}>{item.icon}</span>
            <p className="text-sm">{item.name}</p>
          </NavLink>
        ))}
      </nav>

      <div className="p-6 mt-auto border-t border-slate-100 dark:border-slate-800 space-y-6">
        <div className="p-5 bg-slate-50 dark:bg-slate-800/50 rounded-[24px] border border-slate-100 dark:border-slate-800">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Suporte KLY</p>
          <p className="text-xs font-bold dark:text-white leading-tight mb-3">Dúvidas na estratégia?</p>
          <button 
            onClick={() => navigate('/support')}
            className="w-full py-2.5 bg-white dark:bg-slate-800 text-[11px] text-primary font-black rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 hover:bg-primary hover:text-white transition-all active:scale-95 uppercase tracking-wider"
          >
            Acessar Ajuda
          </button>
        </div>
        <div 
          onClick={() => navigate('/settings')}
          className="flex items-center gap-3 px-2 cursor-pointer group"
        >
           <div className="size-10 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center overflow-hidden group-hover:ring-2 ring-primary/20 transition-all">
             <img src="https://picsum.photos/seed/kly/100/100" className="w-full h-full object-cover" />
           </div>
           <div className="flex flex-col min-w-0">
             <span className="text-sm font-bold truncate dark:text-white">João Duarte</span>
             <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Admin</span>
           </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
