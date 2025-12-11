
"use client";

import React, { useState } from 'react';
import { Loader, Sparkles, User, Users, ArrowLeft } from 'lucide-react';
import { signInByEmail, signInAnonymously } from '@/firebase/auth';

interface LoginFormProps {
  userType: 'member' | 'pro';
  onBack: () => void;
  onSuccess: () => void;
}

const LoginForm = ({ userType, onBack, onSuccess }: LoginFormProps) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await signInByEmail(email, password);
      onSuccess();
    } catch (err: any) {
      console.error(err);
      setError('登入失敗：請檢查帳號密碼，或確認 Firebase 設定。');
    } finally {
        setLoading(false);
    }
  };

  const handleAnonymousLogin = async () => {
    setLoading(true);
    setError('');
    try {
      await signInAnonymously();
      onSuccess();
    } catch (err) {
      setError('訪客登入失敗');
    } finally {
        setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-full p-8 bg-slate-50 animate-fade-in">
      <div className="w-full max-w-sm bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
        <button onClick={onBack} className="text-slate-400 mb-6 flex items-center gap-1 text-sm font-bold hover:text-slate-600 transition"><ArrowLeft size={16}/> 返回</button>
        
        <div className="text-center mb-8">
           <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg ${userType === 'member' ? 'bg-primary' : 'bg-slate-700'}`}>
              {userType === 'member' ? <User size={28} className="text-white"/> : <Users size={28} className="text-white"/>}
           </div>
           <h2 className="text-2xl font-black text-slate-800">{userType === 'member' ? '會員登入' : '專業人員登入'}</h2>
           <p className="text-slate-400 text-xs mt-1">請輸入您的 Firebase 帳號密碼</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-500 mb-1">Email</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 border border-slate-200 rounded-xl bg-slate-50 focus:bg-white focus:ring-2 focus:ring-primary outline-none text-sm transition"
              placeholder="user@health-ez.com"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 mb-1">Password</label>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 border border-slate-200 rounded-xl bg-slate-50 focus:bg-white focus:ring-2 focus:ring-primary outline-none text-sm transition"
              placeholder="••••••••"
            />
          </div>
          
          {error && <div className="text-red-500 text-xs font-bold text-center bg-red-50 p-2 rounded-lg">{error}</div>}

          <button 
            type="submit" 
            disabled={loading}
            className={`w-full py-3 rounded-xl font-bold text-white shadow-lg transform transition active:scale-95 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed ${userType === 'member' ? 'bg-primary hover:bg-primary/90' : 'bg-slate-700 hover:bg-slate-800'}`}
          >
            {loading ? <Loader size={18} className="animate-spin"/> : '登入'}
          </button>
        </form>

        <div className="mt-6 pt-6 border-t border-slate-100">
           <button 
             onClick={handleAnonymousLogin}
             disabled={loading}
             className="w-full py-3 bg-white border border-slate-200 text-slate-600 rounded-xl font-bold text-sm hover:bg-slate-50 transition flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
           >
             <Sparkles size={16} className="text-amber-500"/>
             訪客體驗 (Demo Login)
           </button>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
