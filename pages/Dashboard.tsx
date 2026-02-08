
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Toast from '../components/Toast';

const dataMock = [
  { name: 'Semana 1', spend: 4000, revenue: 5400 },
  { name: 'Semana 2', spend: 3000, revenue: 6398 },
  { name: 'Semana 3', spend: 2000, revenue: 9800 },
  { name: 'Semana 4', spend: 2780, revenue: 3908 },
];

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [hasData, setHasData] = useState(false);
  const [toast, setToast] = useState<{message: string, type: 'success' | 'info'} | null>(null);

  const now = new Date();
  const months = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
  const currentMonthName = months[now.getMonth()];
  const prevMonthName = months[now.getMonth() === 0 ? 11 : now.getMonth() - 1];

  const handleConnect = () => {
    setToast({message: "Redirecionando para interface de sincronização...", type: 'info'});
    setTimeout(() => navigate('/sync'), 800);
  };

  const handleKPIClick = (label: string, value: string) => {
    if (!hasData) {
      setToast({message: "Conecte sua conta para ver os dados reais desta métrica.", type: 'info'});
      return;
    }
    setToast({
      message: `${label}: O valor de ${value} está 12% acima da média do trimestre.`,
      type: 'info'
    });
  };

  const toggleSimulation = () => {
    const newState = !hasData;
    setHasData(newState);
    setToast({
      message: newState ? "Dados simulados carregados com sucesso!" : "Dados limpos. Volte a conectar suas contas.",
      type: newState ? 'success' : 'info'
    });
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold font-display dark:text-white">Visão Geral de Performance</h2>
        <button 
          onClick={toggleSimulation}
          className="text-xs font-bold text-slate-400 hover:text-primary transition-all uppercase tracking-widest border border-slate-200 dark:border-slate-800 px-4 py-2 rounded-full hover:border-primary/50 bg-white dark:bg-slate-900 shadow-sm active:scale-95"
        >
          {hasData ? "Limpar Dados" : "Simular Dados"}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'ROAS Global', value: hasData ? '4.8x' : '0.00', icon: 'trending_up', color: 'text-emerald-500' },
          { label: 'Investimento', value: hasData ? 'R$ 12.450' : 'R$ 0,00', icon: 'payments', color: 'text-primary' },
          { label: 'Cliques Totais', value: hasData ? '8.432' : '0', icon: 'ads_click', color: 'text-blue-500' },
          { label: 'Conversões', value: hasData ? '142' : '0', icon: 'target', color: 'text-purple-500' },
        ].map((kpi, i) => (
          <div 
            key={i} 
            onClick={() => handleKPIClick(kpi.label, kpi.value)}
            className={`bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm transition-all ${!hasData ? 'opacity-60 grayscale' : 'hover:scale-105 hover:shadow-md cursor-pointer hover:border-primary/30 group active:scale-95'}`}
          >
            <div className="flex justify-between items-start mb-2">
              <p className="text-slate-500 dark:text-slate-400 text-sm font-medium group-hover:text-primary transition-colors">{kpi.label}</p>
              <span className={`material-symbols-outlined text-xl ${hasData ? kpi.color : 'text-slate-400'} group-hover:scale-110 transition-transform`}>{kpi.icon}</span>
            </div>
            <p className="text-2xl font-bold dark:text-white font-display">{kpi.value}</p>
            <div className="h-1 w-full bg-slate-100 dark:bg-slate-800 rounded-full mt-4 overflow-hidden">
              <div className={`h-full transition-all duration-1000 ${hasData ? 'bg-primary w-3/4' : 'bg-slate-200 w-0'}`}></div>
            </div>
          </div>
        ))}
      </div>

      {!hasData ? (
        <div className="relative min-h-[500px] flex items-center justify-center">
          <div className="absolute inset-0 grid grid-cols-1 lg:grid-cols-3 gap-6 opacity-20 pointer-events-none">
            <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between">
              <div className="h-40 flex items-end gap-2 px-4">
                {[40, 60, 80, 50, 90].map((h, i) => (
                  <div key={i} className={`flex-1 bg-slate-200 dark:bg-slate-800 rounded-t-lg`} style={{height: `${h}%`}}></div>
                ))}
              </div>
            </div>
            <div className="bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-800 rounded-2xl p-6 flex flex-col items-center justify-center">
              <div className="size-32 rounded-full border-8 border-slate-200 dark:border-slate-800 border-t-transparent animate-pulse"></div>
            </div>
          </div>

          <div className="relative z-10 max-w-xl w-full bg-white dark:bg-slate-900 p-10 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 text-center scale-up-center transition-all">
            <div className="mb-8 flex justify-center">
              <div className="size-20 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-[40px] fill-icon">database_off</span>
              </div>
            </div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 font-display">Conecte seus dados</h2>
            <p className="text-slate-500 dark:text-slate-400 text-base leading-relaxed mb-8 px-4">
              Importe métricas do Meta Ads, Google Ads e TikTok para gerar insights estratégicos automáticos.
            </p>
            <button 
              onClick={handleConnect}
              className="w-full sm:w-auto min-w-[280px] px-8 py-4 bg-primary hover:bg-primary-hover text-white font-bold rounded-2xl transition-all shadow-lg shadow-primary/30 flex items-center justify-center gap-3 group active:scale-95"
            >
              <span className="material-symbols-outlined group-hover:rotate-12 transition-transform">add_link</span>
              Vincular Conta de Ads
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-8 rounded-[32px] border border-slate-200 dark:border-slate-800 shadow-sm h-96 group hover:border-primary/20 transition-colors">
            <div className="flex justify-between items-start mb-6">
              <h3 className="font-bold flex items-center gap-2 dark:text-white">
                Receita vs Gasto
                <span className="text-xs font-normal text-slate-400">Mensal ({currentMonthName})</span>
              </h3>
              <button onClick={() => setToast({message: "Iniciando download do gráfico em PNG...", type: 'success'})} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-400 hover:text-primary transition-all active:scale-95">
                <span className="material-symbols-outlined text-sm">download</span>
              </button>
            </div>
            <div className="h-[80%]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={dataMock}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748B', fontSize: 12}} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748B', fontSize: 12}} />
                    <Tooltip 
                      contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                      cursor={{fill: '#F1F5F9', radius: 8}}
                    />
                    <Bar dataKey="spend" name="Gasto" fill="#333C4E" radius={[6, 6, 0, 0]} barSize={24} />
                    <Bar dataKey="revenue" name="Receita" fill="#F26522" radius={[6, 6, 0, 0]} barSize={24} />
                  </BarChart>
                </ResponsiveContainer>
            </div>
          </div>
          <div className="bg-primary p-8 rounded-[32px] text-white flex flex-col justify-between overflow-hidden relative group cursor-pointer hover:shadow-2xl hover:shadow-primary/20 transition-all active:scale-95 shadow-lg" onClick={() => navigate('/reports')}>
            <div className="relative z-10">
              <h3 className="text-xl font-bold font-display mb-2">Relatórios Gerados</h3>
              <p className="text-white/80 text-sm leading-relaxed">Confira o fechamento consolidado de {prevMonthName} e compare com as metas.</p>
            </div>
            <div className="relative z-10 flex items-center gap-2 font-bold group-hover:translate-x-2 transition-transform">
              <span>Acessar Relatórios</span>
              <span className="material-symbols-outlined">arrow_forward</span>
            </div>
            <span className="material-symbols-outlined absolute -right-4 -bottom-4 text-[180px] text-white/10 group-hover:scale-110 transition-transform rotate-12 pointer-events-none">analytics</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
