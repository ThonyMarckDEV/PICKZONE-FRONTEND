import React, { useState } from 'react';
import { EyeIcon, EyeSlashIcon } from '@heroicons/react/24/outline';

const LoginForm = ({
    username,
    setUsername,
    password,
    setPassword,
    handleLogin,
    rememberMe,
    setRememberMe,
    setShowForgotPassword
}) => {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <div className="w-full animate-fade-up">
            <div className="mb-7 text-center">
                <h2 className="font-display text-xl font-bold text-light-ink dark:text-ink mb-1 tracking-tight">
                    Bienvenido a PickZone
                </h2>
                <p className="text-xs font-medium text-light-ink-subtle dark:text-ink-subtle tracking-wide">
                    Accede a tu panel de control
                </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-3">
                {/* Usuario */}
                <div className="relative group">
                    <div className="absolute inset-0 rounded-xl bg-brand-gold/5 opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 pointer-events-none" />
                    <input
                        type="text"
                        id="username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="relative w-full px-4 py-3.5 
                            bg-light-surface-2 dark:bg-surface-2
                            border border-light-surface-border dark:border-surface-border
                            text-light-ink dark:text-ink
                            text-sm font-medium rounded-xl
                            placeholder-light-ink-ghost dark:placeholder-ink-ghost
                            focus:outline-none focus:border-brand-gold/40
                            focus:bg-light-surface-3 dark:focus:bg-surface-3
                            transition-all duration-200"
                        placeholder="Usuario del sistema"
                        required
                        autoComplete="username"
                    />
                </div>

                {/* Contraseña */}
                <div className="relative group">
                    <div className="absolute inset-0 rounded-xl bg-brand-gold/5 opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 pointer-events-none" />
                    <input
                        type={showPassword ? 'text' : 'password'}
                        id="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="relative w-full px-4 py-3.5 pr-12
                            bg-light-surface-2 dark:bg-surface-2
                            border border-light-surface-border dark:border-surface-border
                            text-light-ink dark:text-ink
                            text-sm font-medium rounded-xl
                            placeholder-light-ink-ghost dark:placeholder-ink-ghost
                            focus:outline-none focus:border-brand-gold/40
                            focus:bg-light-surface-3 dark:focus:bg-surface-3
                            transition-all duration-200"
                        placeholder="Contraseña"
                        required
                        autoComplete="current-password"
                    />
                    <button
                        type="button"
                        onClick={() => setShowPassword(v => !v)}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-light-ink-subtle dark:text-ink-subtle hover:text-light-ink-muted dark:hover:text-ink-muted transition-colors p-1"
                    >
                        {showPassword
                            ? <EyeSlashIcon className="w-4 h-4" />
                            : <EyeIcon className="w-4 h-4" />
                        }
                    </button>
                </div>

                {/* Remember + Olvidé */}
                <div className="flex items-center justify-between py-1">
                    <label className="flex items-center gap-2.5 cursor-pointer select-none group">
                        <div className="relative">
                            <input
                                id="remember-me"
                                type="checkbox"
                                checked={rememberMe}
                                onChange={(e) => setRememberMe(e.target.checked)}
                                className="sr-only peer"
                            />
                            <div className="w-4 h-4 rounded bg-light-surface-3 dark:bg-surface-3 border border-light-surface-4 dark:border-surface-4 peer-checked:border-brand-gold/50 peer-checked:bg-brand-gold/10 transition-all flex items-center justify-center">
                                {rememberMe && (
                                    <svg className="w-2.5 h-2.5 text-brand-gold" viewBox="0 0 10 10" fill="none">
                                        <path d="M1.5 5L4 7.5L8.5 2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                    </svg>
                                )}
                            </div>
                        </div>
                        <span className="text-xs font-medium text-light-ink-subtle dark:text-ink-subtle group-hover:text-light-ink-muted dark:group-hover:text-ink-muted transition-colors">
                            Recordar sesión
                        </span>
                    </label>

                    <button
                        type="button"
                        onClick={() => setShowForgotPassword(true)}
                        className="text-xs font-semibold text-brand-gold hover:text-brand-gold-dark transition-colors"
                    >
                        ¿Problemas?
                    </button>
                </div>

                {/* Submit */}
                <button
                    type="submit"
                    className="relative w-full overflow-hidden group/btn py-3.5 px-4 rounded-xl text-xs font-bold uppercase tracking-[0.15em] transition-all duration-300 hover:-translate-y-0.5"
                >
                    <div className="absolute inset-0 bg-light-surface-3 dark:bg-surface-3 border border-brand-gold/25 rounded-xl transition-all duration-300 group-hover/btn:border-brand-gold/50" />
                    <div className="absolute inset-0 bg-gold-gradient opacity-0 group-hover/btn:opacity-10 rounded-xl transition-opacity duration-300" />
                    <div className="absolute top-0 left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-brand-gold/40 to-transparent" />
                    <span className="relative z-10 text-brand-gold">Ingresar</span>
                </button>
            </form>
        </div>
    );
};

export default LoginForm;