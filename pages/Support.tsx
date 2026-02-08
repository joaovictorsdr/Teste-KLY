
import React, { useState } from 'react';
import Toast from '../components/Toast';

const Support: React.FC = () => {
  const [message, setMessage] = useState('');
  const [toast, setToast] = useState<string | null>(null);
  const currentYear = new Date().getFullYear();

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    setToast("Sua mensagem foi enviada! Responderemos em breve.");
    setMessage('');
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-140px)] flex flex-col gap-6 animate-in zoom-in-95 duration-500">
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
      
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 px-2">
        <div>
          <h1 className="text-3xl font-bold font-display dark:text-white tracking-tight">Central de Atendimento</h1>
          <p className="text-slate-500 dark:text-slate-400">Suporte estratégico e técnico para sua agência.</p>
        </div>
        <div className="flex -space-x-3">
          {[1, 2, 3].map((i) => (
            <img key={i} src={`https://picsum.photos/seed/consultant${i}/100/100`} className="size-10 rounded-full border-2 border-white dark:border-slate-900 object-cover" alt="Consultant" />
          ))}
          <div className="size-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center border-2 border-white dark:border-slate-900 text-[10px] font-bold text-slate-400">+5</div>
        </div>
      </div>

      <div className="flex-1 bg-white dark:bg-slate-900 rounded-[40px] border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col">
        <div className="flex-1 p-8 overflow-y-auto custom-scrollbar space-y-6">
          <div className="flex gap-4 max-w-[80%]">
            <div className="size-10 rounded-2xl bg-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-white">support_agent</span>
            </div>
            <div className="space-y-2">
              <div className="bg-slate-50 dark:bg-slate-800 p-5 rounded-[28px] rounded-tl-none shadow-sm">
                <p className="text-sm leading-relaxed dark:text-slate-200">
                  Olá! Eu sou o assistente da <strong>KLY Performance</strong>. Como posso ajudar com sua estratégia ou conta hoje?
                </p>
              </div>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest px-2">Consultor • Agora</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-12">
            {[
              { title: 'Dúvida sobre ROAS', desc: 'Entenda como calculamos suas métricas.', icon: 'analytics' },
              { title: 'Ajuste de Investimento', desc: 'Solicite mudança de budget nas contas.', icon: 'payments' },
              { title: 'Erro de Sincronização', desc: 'Relate problemas com APIs externas.', icon: 'sync_problem' },
              { title: 'Novo Planejamento', desc: `Inicie uma nova estratégia para ${currentYear}.`, icon: 'rocket_launch' },
            ].map((topic, i) => (
              <button 
                key={i}
                onClick={() => setMessage(`Gostaria de falar sobre: ${topic.title}`)}
                className="text-left p-6 rounded-3xl border border-slate-100 dark:border-slate-800 hover:border-primary/30 hover:bg-primary/5 transition-all group"
              >
                <span className="material-symbols-outlined text-primary mb-3 group-hover:scale-110 transition-transform">{topic.icon}</span>
                <h3 className="font-bold text-sm mb-1 dark:text-white">{topic.title}</h3>
                <p className="text-xs text-slate-500">{topic.desc}</p>
              </button>
            ))}
          </div>
        </div>

        <div className="p-6 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-800">
          <form onSubmit={handleSend} className="relative flex items-center gap-4">
            <input 
              type="text" 
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Digite sua mensagem ou escolha um tópico acima..." 
              className="flex-1 bg-white dark:bg-slate-900 border-none rounded-2xl px-6 py-4 text-sm shadow-sm focus:ring-2 ring-primary/20 dark:text-white"
            />
            <button 
              type="submit"
              className="bg-primary text-white size-12 rounded-2xl flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-all"
            >
              <span className="material-symbols-outlined">send</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Support;
