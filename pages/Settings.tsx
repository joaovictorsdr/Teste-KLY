
import React, { useState } from 'react';
import Toast from '../components/Toast';

const Settings: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'profile' | 'notifications' | 'team' | 'billing'>('profile');
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [toast, setToast] = useState<{message: string, type: 'success' | 'info'} | null>(null);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setToast({message: "Perfil atualizado com sucesso!", type: 'success'});
    }, 1500);
  };

  const handleUploadPhoto = () => {
    setIsUploading(true);
    setTimeout(() => {
      setIsUploading(false);
      setToast({message: "Sua foto de perfil foi alterada.", type: 'success'});
    }, 2000);
  };

  const tabs = [
    { id: 'profile', name: 'Perfil e Conta', icon: 'account_circle' },
    { id: 'notifications', name: 'Notificações', icon: 'notifications' },
    { id: 'team', name: 'Equipe', icon: 'groups' },
    { id: 'billing', name: 'Assinatura', icon: 'credit_card' },
  ] as const;

  return (
    <div className="max-w-5xl mx-auto space-y-12 animate-in fade-in duration-500 pb-20">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      
      <div className="flex flex-col md:flex-row gap-10">
        <aside className="w-full md:w-72">
          <h1 className="text-2xl font-bold mb-8 px-4 font-display dark:text-white">Configurações</h1>
          <nav className="space-y-2">
            {tabs.map(tab => (
              <button 
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setToast({message: `Navegando para: ${tab.name}`, type: 'info'});
                }}
                className={`flex items-center w-full px-5 py-4 text-sm font-bold rounded-2xl transition-all text-left group active:scale-95 ${
                  activeTab === tab.id 
                    ? 'bg-primary/10 text-primary shadow-sm' 
                    : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                <span className={`material-symbols-outlined mr-4 group-hover:scale-110 transition-transform ${activeTab === tab.id ? 'fill-icon' : ''}`}>{tab.icon}</span>
                {tab.name}
              </button>
            ))}
          </nav>
        </aside>

        <div className="flex-1">
          {activeTab === 'profile' && (
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
              <section className="bg-white dark:bg-slate-900 rounded-[40px] shadow-sm border border-slate-200 dark:border-slate-800 p-10">
                <h2 className="text-xl font-bold mb-8 dark:text-white font-display">Dados do Administrador</h2>
                <div className="space-y-8">
                  <div className="flex items-center gap-8">
                    <div className="size-24 rounded-[32px] bg-slate-100 dark:bg-slate-800 flex items-center justify-center border-2 border-slate-200 dark:border-slate-700 relative overflow-hidden">
                      {isUploading ? (
                        <span className="material-symbols-outlined text-primary text-4xl animate-spin">sync</span>
                      ) : (
                        <img src="https://picsum.photos/seed/kly/100/100" className="w-full h-full object-cover" alt="Profile" />
                      )}
                      <button 
                        onClick={handleUploadPhoto} 
                        disabled={isUploading}
                        className="absolute bottom-1 right-1 p-2 bg-primary text-white rounded-xl shadow-xl hover:scale-110 active:scale-95 transition-all disabled:opacity-50"
                      >
                        <span className="material-symbols-outlined text-[16px]">{isUploading ? 'sync' : 'photo_camera'}</span>
                      </button>
                    </div>
                    <div>
                      <p className="font-bold dark:text-white mb-1">Avatar de Perfil</p>
                      <p className="text-xs text-slate-400 uppercase tracking-widest font-medium">PNG ou JPG (Até 2MB)</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Nome de Exibição</label>
                      <input className="w-full px-6 py-4 bg-slate-50 dark:bg-slate-800 border-none rounded-2xl focus:ring-2 ring-primary/20 text-sm dark:text-white transition-all shadow-inner" defaultValue="João Duarte" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">E-mail Profissional</label>
                      <input className="w-full px-6 py-4 bg-slate-50 dark:bg-slate-800 border-none rounded-2xl focus:ring-2 ring-primary/20 text-sm dark:text-white transition-all shadow-inner" defaultValue="joao@agenciakly.com.br" />
                    </div>
                  </div>
                </div>
              </section>

              <div className="flex justify-end pt-4">
                <button 
                  onClick={handleSave}
                  disabled={isSaving}
                  className="px-12 py-4 bg-primary text-white font-bold rounded-2xl hover:bg-primary-hover shadow-xl shadow-primary/20 transition-all active:scale-95 disabled:opacity-50 flex items-center gap-3 min-w-[200px] justify-center"
                >
                  {isSaving ? <span className="animate-spin material-symbols-outlined">sync</span> : <span className="material-symbols-outlined">save</span>}
                  {isSaving ? 'Salvando...' : 'Salvar Alterações'}
                </button>
              </div>
            </div>
          )}

          {activeTab !== 'profile' && (
            <div className="bg-white dark:bg-slate-900 rounded-[40px] shadow-sm border border-slate-200 dark:border-slate-800 p-20 flex flex-col items-center text-center animate-in zoom-in-95 duration-300">
               <span className="material-symbols-outlined text-6xl text-slate-100 dark:text-slate-800 mb-6 group-hover:rotate-12 transition-transform">lock</span>
               <h3 className="text-xl font-bold dark:text-white mb-2">Módulo em Desenvolvimento</h3>
               <p className="text-slate-500 max-w-xs mb-8">Estamos aprimorando a gestão de {activeTab} para sua conta.</p>
               <button 
                  onClick={() => {
                    setActiveTab('profile');
                    setToast({message: "Retornando para Perfil...", type: 'info'});
                  }}
                  className="px-6 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl text-sm font-bold hover:bg-primary/10 hover:text-primary transition-all active:scale-95"
                >
                  Voltar para Perfil
                </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Settings;
