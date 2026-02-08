
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../supabase';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSignUp, setIsSignUp] = useState(false);
  const navigate = useNavigate();
  const currentYear = new Date().getFullYear();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (isSignUp) {
        const { error } = await supabase.auth.signUp({
          email,
          password,
        });
        if (error) throw error;
        alert('Cadastro realizado! Verifique seu e-mail para confirmar.');
        setIsSignUp(false);
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        navigate('/dashboard');
      }
    } catch (err: any) {
      setError(err.message || 'Erro ao processar solicitação');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-white dark:bg-slate-950 font-sans">
      <main className="w-full md:w-1/2 flex items-center justify-center p-8 lg:p-16">
        <div className="max-w-md w-full space-y-12">
          {/* Logo KLY conforme anexo */}
          <div className="flex flex-col items-center md:items-start">
            <div className="flex items-center text-6xl font-black tracking-tighter select-none font-display">
              <span className="text-secondary dark:text-gray-100">KL</span>
              <span className="text-primary">Y</span>
            </div>
          </div>

          <div className="space-y-2 text-center md:text-left">
            <h1 className="text-3xl font-bold tracking-tight text-secondary dark:text-white font-display">
              {isSignUp ? 'Criar sua conta' : 'Bem-vindo'}
            </h1>
            <p className="text-gray-500 dark:text-gray-400">
              {isSignUp ? 'Preencha os dados abaixo.' : 'Entre com suas credenciais para continuar.'}
            </p>
          </div>

          {error && (
            <div className="p-4 bg-red-50 text-red-600 rounded-2xl text-sm border border-red-100 animate-in fade-in duration-300">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-400" htmlFor="email">E-mail</label>
                <div className="relative group">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors">mail</span>
                  <input
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-900 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none transition-all dark:text-white"
                    id="email"
                    type="email"
                    placeholder="seu@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400" htmlFor="password">Senha</label>
                </div>
                <div className="relative group">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors">lock</span>
                  <input
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-slate-900 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none transition-all dark:text-white"
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>
            </div>

            <button
              disabled={loading}
              className="w-full bg-primary hover:bg-primary-hover text-white font-bold py-4 px-4 rounded-2xl shadow-xl shadow-primary/20 transition-all transform active:scale-[0.98] flex items-center justify-center space-x-2 disabled:opacity-50"
              type="submit"
            >
              {loading ? (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              ) : (
                <>
                  <span>{isSignUp ? 'Cadastrar' : 'Entrar na Plataforma'}</span>
                  <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                </>
              )}
            </button>
          </form>

          <div className="text-center">
             <button 
                onClick={() => setIsSignUp(!isSignUp)}
                className="text-sm text-slate-500 hover:text-primary font-bold transition-colors"
             >
               {isSignUp ? 'Já tem conta? Login' : 'Não tem conta? Cadastre-se'}
             </button>
          </div>

          <footer className="pt-8 text-center md:text-left border-t border-gray-100 dark:border-slate-800">
            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">© {currentYear} KLY. Todos os direitos reservados.</p>
          </footer>
        </div>
      </main>

      <aside className="hidden md:flex w-1/2 bg-secondary dark:bg-slate-950 relative overflow-hidden items-center justify-center p-12 lg:p-24">
        <div className="absolute top-0 right-0 w-full h-full opacity-5">
           <svg width="100%" height="100%"><defs><pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/></pattern></defs><rect width="100%" height="100%" fill="url(#grid)" /></svg>
        </div>
        <div className="absolute top-[-20%] right-[-20%] w-[80%] h-[80%] bg-primary/20 blur-[150px] rounded-full"></div>
        
        <div className="relative z-10 text-white max-w-lg">
          <div className="mb-8 inline-flex items-center px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
            <span className="flex h-2 w-2 rounded-full bg-primary mr-3 animate-pulse"></span>
            <span className="text-[10px] font-bold tracking-widest uppercase">Inteligência de Dados</span>
          </div>
          <h2 className="text-5xl font-extrabold leading-[1.1] mb-8 font-display">
            A nova era da <br/>
            sua <span className="text-primary underline decoration-4 underline-offset-8">performance</span>.
          </h2>
          <p className="text-gray-400 text-lg mb-12 leading-relaxed font-medium">
            Gerencie investimentos, conteúdo e resultados em uma única interface pensada para escala.
          </p>
          <div className="flex items-center gap-6">
             <div className="flex -space-x-3">
               {[1,2,3,4].map(i => <img key={i} className="size-10 rounded-full border-2 border-secondary" src={`https://picsum.photos/seed/${i+10}/100/100`} />)}
             </div>
             <p className="text-xs font-bold text-gray-300">Utilizado por mais de 40 agências</p>
          </div>
        </div>
      </aside>
    </div>
  );
};

export default Login;
