import React from 'react';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';

const ForgotPasswordForm = ({ username, setUsername, handleForgotPassword, setShowForgotPassword }) => {
    return (
        <div className="w-full animate-fade-up">
            <div className="mb-7 text-center">
                <h2 className="font-display text-xl font-bold text-light-ink dark:text-ink mb-1 tracking-tight">
                    Recuperar acceso
                </h2>
                <p className="text-xs font-medium text-light-ink-subtle dark:text-ink-subtle tracking-wide">
                    Ingresa tu usuario del sistema
                </p>
            </div>

            <form onSubmit={handleForgotPassword} className="space-y-3">
                <div className="relative group">
                    <div className="absolute inset-0 rounded-xl bg-brand-gold/5 opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 pointer-events-none" />
                    <input
                        type="text"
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
                        placeholder="Tu nombre de usuario"
                        required
                        autoComplete="username"
                    />
                </div>

                <div className="pt-1 space-y-2">
                    <button
                        type="submit"
                        className="relative w-full overflow-hidden group/btn py-3.5 px-4 rounded-xl text-xs font-bold uppercase tracking-[0.15em] transition-all duration-300 hover:-translate-y-0.5"
                    >
                        <div className="absolute inset-0 bg-light-surface-3 dark:bg-surface-3 border border-brand-gold/25 rounded-xl transition-all duration-300 group-hover/btn:border-brand-gold/50" />
                        <div className="absolute inset-0 bg-gold-gradient opacity-0 group-hover/btn:opacity-10 rounded-xl transition-opacity duration-300" />
                        <div className="absolute top-0 left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-brand-gold/40 to-transparent" />
                        <span className="relative z-10 text-brand-gold">Solicitar recuperación</span>
                    </button>

                    <button
                        type="button"
                        onClick={() => { setShowForgotPassword(false); setUsername(''); }}
                        className="flex items-center justify-center gap-2 w-full py-3.5 px-4 rounded-xl text-xs font-semibold uppercase tracking-wider
                            text-light-ink-subtle dark:text-ink-subtle
                            bg-light-surface-2 dark:bg-surface-2
                            border border-light-surface-border dark:border-surface-border
                            hover:border-light-surface-4 dark:hover:border-surface-4
                            hover:text-light-ink-muted dark:hover:text-ink-muted
                            transition-all duration-200"
                    >
                        <ArrowLeftIcon className="w-3.5 h-3.5" />
                        Volver al login
                    </button>
                </div>
            </form>
        </div>
    );
};

export default ForgotPasswordForm;