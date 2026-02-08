
import React, { useState } from 'react';
import Toast from '../components/Toast';

const Reports: React.FC = () => {
  const now = new Date();
  const months = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
  const currentMonthName = months[now.getMonth()];
  const prevMonthName = months[now.getMonth() === 0 ? 11 : now.getMonth() - 1];
  const currentYear = now.getFullYear();

  const initialReports = [
    { id: 1, name: `Mensal ${currentMonthName} ${currentYear}`, type: 'Performance', period: `01/${now.getMonth() + 1}/${currentYear} - Hoje`, date: `Hoje - 09:15`, typeColor: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300' },
    { id: 2, name: `Estratégia de Conteúdo Q${Math.floor(now.getMonth() / 3) + 1}`, type: 'Conteúdo', period: `${currentYear}`, date: `Ontem - 14:30`, typeColor: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300' },
    { id: 3, name: `Análise de Ads - ${prevMonthName} ${currentYear}`, type: 'Performance', period: `01/${now.getMonth() || 12} - 30/${now.getMonth() || 12}`, date: `Há 2 dias - 10:00`, typeColor: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300' },
    { id: 4, name: `Fechamento Anual ${currentYear - 1}`, type: 'Performance', period: `01/01/${currentYear - 1} - 31/12/${currentYear - 1}`, date: `03 Jan, ${currentYear} - 11:20`, typeColor: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300' },
  ];

  const [searchTerm, setSearchTerm] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [processingId, setProcessingId] = useState<string | null>(null);
  const [toast, setToast] = useState<{message: string, type: 'success' | 'info'} | null>(null);

  const filteredReports = initialReports.filter(report => 
    report.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    report.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setToast({message: "Novo relatório consolidado criado com sucesso!", type: 'success'});
    }, 2500);
  };

  const handleAction = (id: number, type: string) => {
    const actionKey = `${id}-${type}`;
    setProcessingId(actionKey);
    
    setTimeout(() => {
      setProcessingId(null);
      setToast({
        message: type === 'Visualização' ? `Abrindo visualização em tela cheia...` : `O arquivo ${type} foi baixado com sucesso!`,
        type: 'success'
      });
    }, 1800);
  };

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white font-display">Central de Relatórios</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Gerencie documentos e planilhas de performance.</p>
        </div>
        <button 
          onClick={handleGenerate}
          disabled={isGenerating}
          className="bg-primary hover:bg-primary-hover text-white font-semibold py-3.5 px-8 rounded-2xl shadow-lg shadow-primary/20 transition-all flex items-center justify-center gap-2 active:scale-95 disabled:opacity-70 min-w-[220px]"
        >
          {isGenerating ? (
            <span className="animate-spin material-symbols-outlined text-xl">sync</span>
          ) : (
            <span className="material-symbols-outlined text-xl">add_chart</span>
          )}
          <span>{isGenerating ? 'Compilando Dados...' : 'Gerar Novo Relatório'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm cursor-help transition-all hover:border-primary/40 active:scale-95" onClick={() => setToast({message: "Total de relatórios arquivados nesta agência.", type: 'info'})}>
          <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Relatórios Totais</p>
          <p className="text-3xl font-bold mt-1 dark:text-white font-display">128</p>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm cursor-help transition-all hover:border-primary/40 active:scale-95" onClick={() => setToast({message: "Relatórios gerados neste ciclo mensal.", type: 'info'})}>
          <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Este Mês</p>
          <p className="text-3xl font-bold mt-1 text-primary font-display">24</p>
        </div>
        <div className="md:col-span-2 flex items-center gap-3 bg-white dark:bg-slate-900 px-6 py-2 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm focus-within:ring-2 ring-primary/20 transition-all">
          <span className="material-symbols-outlined text-slate-400">search</span>
          <input 
            type="text" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar por nome ou categoria..." 
            className="w-full bg-transparent border-none focus:ring-0 text-sm py-4 dark:text-white"
          />
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-[32px] border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800">
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-slate-500">Nome do Arquivo</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-slate-500">Tipo</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-slate-500">Última Edição</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-slate-500 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredReports.map((report) => (
                <tr key={report.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/30 transition-colors">
                  <td className="px-6 py-6 font-semibold text-slate-800 dark:text-slate-200">{report.name}</td>
                  <td className="px-6 py-6">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${report.typeColor}`}>
                      {report.type}
                    </span>
                  </td>
                  <td className="px-6 py-6 text-sm text-slate-500">{report.date}</td>
                  <td className="px-6 py-6 text-right">
                    <div className="flex justify-end gap-1">
                      <button 
                        onClick={() => handleAction(report.id, 'Visualização')} 
                        disabled={!!processingId}
                        className="p-2.5 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-xl text-slate-400 hover:text-primary transition-all disabled:opacity-30 active:scale-95"
                      >
                        {processingId === `${report.id}-Visualização` ? <span className="animate-spin material-symbols-outlined text-[20px]">sync</span> : <span className="material-symbols-outlined text-[20px]">visibility</span>}
                      </button>
                      <button 
                        onClick={() => handleAction(report.id, 'PDF')} 
                        disabled={!!processingId}
                        className="p-2.5 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-xl text-slate-400 hover:text-red-500 transition-all disabled:opacity-30 active:scale-95"
                      >
                        {processingId === `${report.id}-PDF` ? <span className="animate-spin material-symbols-outlined text-[20px]">sync</span> : <span className="material-symbols-outlined text-[20px]">picture_as_pdf</span>}
                      </button>
                      <button 
                        onClick={() => handleAction(report.id, 'Excel')} 
                        disabled={!!processingId}
                        className="p-2.5 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-xl text-slate-400 hover:text-green-500 transition-all disabled:opacity-30 active:scale-95"
                      >
                        {processingId === `${report.id}-Excel` ? <span className="animate-spin material-symbols-outlined text-[20px]">sync</span> : <span className="material-symbols-outlined text-[20px]">table_chart</span>}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Reports;
