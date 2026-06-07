import React, { useState, useMemo } from 'react';
import { useAuth } from 'context/AuthContext';
import jwtUtils from 'utilities/Token/jwtUtils';
import {
    TrendingUp, Target, Flame, Star, Clock,
    ChevronRight, Filter, Lock, CheckCircle, XCircle,
    BarChart2, Users, Zap, Shield
} from 'lucide-react';

// ── Data mock ─────────────────────────────────────────────────────────────────
const PICKS_MOCK = [
    {
        id: 1, tipster: 'ElToro', avatar: 'ET', winrate: 74, picks_mes: 32,
        deporte: 'Fútbol', liga: 'Premier League', partido: 'Man City vs Arsenal',
        fecha: 'Hoy 20:45', mercado: '1X2', prediccion: 'Man City', cuota: 1.85,
        stake: 4, estado: 'pendiente', premium: false,
        descripcion: 'City en casa sin perder los últimos 12. Arsenal de visita baja mucho.'
    },
    {
        id: 2, tipster: 'PickMaster', avatar: 'PM', winrate: 68, picks_mes: 45,
        deporte: 'Baloncesto', liga: 'NBA', partido: 'Lakers vs Warriors',
        fecha: 'Hoy 02:30', mercado: 'Total', prediccion: 'Más de 224.5', cuota: 1.92,
        stake: 3, estado: 'pendiente', premium: false,
        descripcion: 'Ambos equipos sobre 110ppg en los últimos 5. Ritmo alto garantizado.'
    },
    {
        id: 3, tipster: 'ProAnalyst', avatar: 'PA', winrate: 81, picks_mes: 28,
        deporte: 'Tenis', liga: 'ATP Masters', partido: 'Djokovic vs Alcaraz',
        fecha: 'Mañana 15:00', mercado: 'Ganador', prediccion: 'Alcaraz', cuota: 2.10,
        stake: 2, estado: 'pendiente', premium: true,
        descripcion: 'Alcaraz en superficie dura últimamente imparable. Djokovic en forma irregular.'
    },
    {
        id: 4, tipster: 'ElToro', avatar: 'ET', winrate: 74, picks_mes: 32,
        deporte: 'Fútbol', liga: 'La Liga', partido: 'Real Madrid vs Barça',
        fecha: 'Ayer', mercado: 'Ambos marcan', prediccion: 'Sí', cuota: 1.72,
        stake: 3, estado: 'ganado', premium: false,
        descripcion: 'Clásico siempre con goles de ambos lados históricamente.'
    },
    {
        id: 5, tipster: 'GoldenBet', avatar: 'GB', winrate: 61, picks_mes: 55,
        deporte: 'Fútbol', liga: 'Serie A', partido: 'Inter vs Juventus',
        fecha: 'Ayer', mercado: '1X2', prediccion: 'Empate', cuota: 3.40,
        stake: 2, estado: 'perdido', premium: false,
        descripcion: "Derby d'Italia históricamente equilibrado. Cuota valor."
    },
    {
        id: 6, tipster: 'ProAnalyst', avatar: 'PA', winrate: 81, picks_mes: 28,
        deporte: 'Baloncesto', liga: 'EuroLeague', partido: 'Real Madrid vs CSKA',
        fecha: 'Hoy 21:00', mercado: 'Handicap', prediccion: 'Real Madrid -4.5', cuota: 1.95,
        stake: 5, estado: 'pendiente', premium: true,
        descripcion: 'Madrid en casa con ventaja histórica sobre CSKA. Defensa sólida.'
    },
];

const STATS = [
    { label: 'Picks Activos',  value: '247',  icon: Target,     color: 'text-emerald-400' },
    { label: 'Tipsters',       value: '38',   icon: Users,      color: 'text-sky-400'     },
    { label: 'Win Rate Medio', value: '67%',  icon: TrendingUp, color: 'text-brand-gold'  },
    { label: 'Racha Activa',   value: '12W',  icon: Flame,      color: 'text-brand-red'   },
];

const DEPORTES = ['Todos', 'Fútbol', 'Baloncesto', 'Tenis'];
const ESTADOS  = ['Todos', 'Pendiente', 'Ganado', 'Perdido'];

// ── Helpers ───────────────────────────────────────────────────────────────────
const stakeLabel = (n) => '●'.repeat(n) + '○'.repeat(5 - n);

const estadoBadge = (estado) => {
    if (estado === 'ganado')
        return (
            <span className="flex items-center gap-1 text-emerald-500 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-400/10 border border-emerald-200 dark:border-emerald-400/20 text-[10px] font-black uppercase px-2 py-0.5 rounded-full">
                <CheckCircle size={10} /> Ganado
            </span>
        );
    if (estado === 'perdido')
        return (
            <span className="flex items-center gap-1 text-brand-red bg-brand-red/10 border border-brand-red/20 text-[10px] font-black uppercase px-2 py-0.5 rounded-full">
                <XCircle size={10} /> Perdido
            </span>
        );
    return (
        <span className="flex items-center gap-1 text-brand-gold bg-brand-gold/10 border border-brand-gold/20 text-[10px] font-black uppercase px-2 py-0.5 rounded-full">
            <Clock size={10} /> Pendiente
        </span>
    );
};

const deporteIcon = (d) => {
    if (d === 'Fútbol')     return '⚽';
    if (d === 'Baloncesto') return '🏀';
    if (d === 'Tenis')      return '🎾';
    return '🏆';
};

// ── Pick Card ─────────────────────────────────────────────────────────────────
const PickCard = ({ pick, isAuthenticated }) => {
    const bloqueado = pick.premium && !isAuthenticated;

    const borderColor =
        pick.estado === 'ganado'  ? 'border-emerald-200 dark:border-emerald-400/20' :
        pick.estado === 'perdido' ? 'border-brand-red/30 dark:border-brand-red/20'  :
        'border-light-surface-border dark:border-surface-border';

    const barColor =
        pick.estado === 'ganado'  ? 'bg-emerald-400' :
        pick.estado === 'perdido' ? 'bg-brand-red'   :
        'bg-brand-gold';

    return (
        <div className={`relative bg-light-surface-1 dark:bg-surface-1 rounded-2xl border overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-luxury-light dark:hover:shadow-luxury ${borderColor}`}>
            <div className={`h-[2px] w-full ${barColor}`} />

            <div className="p-4">
                {/* Header */}
                <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                        <div className="h-8 w-8 bg-light-surface-3 dark:bg-surface-3 border border-light-surface-border dark:border-surface-border rounded-lg flex items-center justify-center text-light-ink dark:text-ink text-[10px] font-black">
                            {pick.avatar}
                        </div>
                        <div>
                            <p className="text-xs font-black text-light-ink dark:text-ink">{pick.tipster}</p>
                            <p className="text-[10px] text-light-ink-subtle dark:text-ink-subtle font-bold">{pick.winrate}% win rate</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap justify-end">
                        {pick.premium && (
                            <span className="flex items-center gap-1 bg-brand-gold/10 border border-brand-gold/25 text-brand-gold text-[9px] font-black uppercase px-2 py-0.5 rounded-full">
                                <Star size={8} /> PREMIUM
                            </span>
                        )}
                        {estadoBadge(pick.estado)}
                    </div>
                </div>

                {/* Partido */}
                <div className="mb-3">
                    <div className="flex items-center gap-1.5 mb-1">
                        <span className="text-base">{deporteIcon(pick.deporte)}</span>
                        <span className="text-[10px] font-bold text-light-ink-subtle dark:text-ink-subtle uppercase tracking-wider">{pick.liga}</span>
                        <span className="text-[10px] text-light-ink-ghost dark:text-ink-ghost">·</span>
                        <span className="text-[10px] font-bold text-light-ink-subtle dark:text-ink-subtle">{pick.fecha}</span>
                    </div>
                    <p className="text-sm font-black text-light-ink dark:text-ink">{pick.partido}</p>
                </div>

                {/* Predicción + cuota */}
                {bloqueado ? (
                    <div className="flex items-center justify-center gap-2 bg-light-surface-3 dark:bg-surface-3 border border-light-surface-border dark:border-surface-border rounded-xl py-3 mb-3">
                        <Lock size={14} className="text-brand-gold" />
                        <span className="text-xs font-black text-light-ink dark:text-ink uppercase tracking-wider">Inicia sesión para ver</span>
                    </div>
                ) : (
                    <div className="flex items-center gap-2 mb-3">
                        <div className="flex-1 bg-light-surface-2 dark:bg-surface-2 border border-light-surface-border dark:border-surface-border rounded-xl px-3 py-2">
                            <p className="text-[9px] font-bold text-light-ink-subtle dark:text-ink-subtle uppercase mb-0.5">{pick.mercado}</p>
                            <p className="text-sm font-black text-light-ink dark:text-ink">{pick.prediccion}</p>
                        </div>
                        <div className="relative bg-light-surface-3 dark:bg-surface-3 border border-brand-red/30 rounded-xl px-4 py-2 text-center overflow-hidden">
                            <div className="absolute inset-0 bg-red-gradient opacity-10 dark:opacity-15" />
                            <p className="relative text-[9px] font-bold text-brand-red uppercase mb-0.5">Cuota</p>
                            <p className="relative text-lg font-black text-light-ink dark:text-ink leading-none">{pick.cuota}</p>
                        </div>
                    </div>
                )}

                {/* Descripción */}
                {!bloqueado && (
                    <p className="text-[11px] text-light-ink-subtle dark:text-ink-subtle leading-relaxed mb-3 line-clamp-2">{pick.descripcion}</p>
                )}

                {/* Footer */}
                <div className="flex items-center justify-between pt-2 border-t border-light-surface-border dark:border-surface-border">
                    <div>
                        <p className="text-[9px] font-bold text-light-ink-ghost dark:text-ink-ghost uppercase mb-0.5">Stake</p>
                        <p className="text-[11px] font-black text-brand-gold tracking-wider">{stakeLabel(pick.stake)}</p>
                    </div>
                    <button className="flex items-center gap-1 text-[10px] font-black text-brand-gold uppercase tracking-wider hover:gap-2 transition-all">
                        Ver análisis <ChevronRight size={12} />
                    </button>
                </div>
            </div>
        </div>
    );
};

// ── Página principal ──────────────────────────────────────────────────────────
const PicksZone = () => {
    const { isAuthenticated } = useAuth();
    const token    = jwtUtils.getAccessTokenFromCookie();
    const userData = useMemo(() => {
        if (!token) return null;
        return { name: jwtUtils.getName(token), role: jwtUtils.getUserRole(token) };
    }, [token]);

    const [deporteActivo, setDeporteActivo] = useState('Todos');
    const [estadoActivo,  setEstadoActivo]  = useState('Todos');

    const picksFiltrados = useMemo(() => {
        return PICKS_MOCK.filter(p => {
            const okDeporte = deporteActivo === 'Todos' || p.deporte === deporteActivo;
            const okEstado  = estadoActivo  === 'Todos' || p.estado  === estadoActivo.toLowerCase();
            return okDeporte && okEstado;
        });
    }, [deporteActivo, estadoActivo]);

    return (
        <div className="min-h-screen bg-light-surface dark:bg-surface transition-colors duration-300">

            {/* ── Hero ── */}
            <div className="bg-light-surface-1 dark:bg-surface-1 border-b border-light-surface-border dark:border-surface-border relative overflow-hidden transition-colors duration-300">
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-0 left-0 w-96 h-64 bg-brand-red/5 dark:bg-brand-red/8 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
                    <div className="absolute top-0 right-0 w-80 h-48 bg-brand-gold/4 dark:bg-brand-gold/6 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3" />
                </div>
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-brand-gold/30 to-transparent" />

                <div className="relative z-10 px-6 py-10 max-w-6xl mx-auto">
                    {isAuthenticated ? (
                        <div className="flex items-center gap-4 mb-6">
                            <div className="relative">
                                <div className="absolute inset-0 bg-gold-gradient opacity-20 rounded-2xl blur-sm" />
                                <div className="relative h-12 w-12 bg-light-surface-3 dark:bg-surface-3 border border-brand-gold/25 rounded-2xl flex items-center justify-center text-brand-gold text-lg font-black shadow-gold-sm">
                                    {userData?.name?.charAt(0) || 'U'}
                                </div>
                            </div>
                            <div>
                                <p className="text-light-ink-subtle dark:text-ink-subtle text-xs font-bold uppercase tracking-widest">Bienvenido de nuevo</p>
                                <h1 className="font-display text-2xl font-bold text-light-ink dark:text-ink">{userData?.name}</h1>
                            </div>
                        </div>
                    ) : (
                        <div className="mb-6">
                            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-brand-red/10 border border-brand-red/20 rounded-full text-brand-red text-[10px] font-black uppercase tracking-widest mb-4">
                                <Zap size={10} /> Picks en tiempo real
                            </div>
                            <h1 className="font-display text-3xl sm:text-4xl font-bold text-light-ink dark:text-ink leading-tight mb-2">
                                Los mejores picks<br />
                                <span className="text-brand-gold">de apuestas deportivas</span>
                            </h1>
                            <p className="text-light-ink-subtle dark:text-ink-subtle text-sm font-medium max-w-md">
                                Análisis experto, cuotas de valor y tipsters verificados. Inicia sesión para ver todos los picks.
                            </p>
                        </div>
                    )}

                    {/* Stats */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {STATS.map(({ label, value, icon: Icon, color }) => (
                            <div key={label} className="bg-light-surface-2 dark:bg-surface-2 border border-light-surface-border dark:border-surface-border rounded-2xl px-4 py-3 flex items-center gap-3 shadow-inner-sm-light dark:shadow-inner-sm transition-colors duration-300">
                                <Icon size={20} className={color} />
                                <div>
                                    <p className="text-light-ink dark:text-ink font-black text-lg leading-none">{value}</p>
                                    <p className="text-light-ink-subtle dark:text-ink-subtle text-[10px] font-bold uppercase tracking-wide mt-0.5">{label}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* ── Filtros ── */}
            <div className="bg-light-surface-1 dark:bg-surface-1 border-b border-light-surface-border dark:border-surface-border sticky top-14 z-20 transition-colors duration-300">
                <div className="max-w-6xl mx-auto px-6 py-3 flex flex-wrap items-center gap-4">
                    <div className="flex items-center gap-1.5">
                        <Filter size={13} className="text-light-ink-subtle dark:text-ink-subtle" />
                        <span className="text-[10px] font-black text-light-ink-subtle dark:text-ink-subtle uppercase tracking-wider">Deporte</span>
                        <div className="flex gap-1 ml-1">
                            {DEPORTES.map(d => (
                                <button
                                    key={d}
                                    onClick={() => setDeporteActivo(d)}
                                    className={`px-3 py-1 rounded-lg text-[11px] font-black uppercase tracking-wide transition-all ${
                                        deporteActivo === d
                                            ? 'bg-brand-red text-white shadow-red-sm'
                                            : 'text-light-ink-subtle dark:text-ink-subtle hover:bg-light-surface-3 dark:hover:bg-surface-3 hover:text-light-ink dark:hover:text-ink'
                                    }`}
                                >
                                    {d}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="w-px h-5 bg-light-surface-border dark:bg-surface-border hidden sm:block" />

                    <div className="flex items-center gap-1.5">
                        <BarChart2 size={13} className="text-light-ink-subtle dark:text-ink-subtle" />
                        <span className="text-[10px] font-black text-light-ink-subtle dark:text-ink-subtle uppercase tracking-wider">Estado</span>
                        <div className="flex gap-1 ml-1">
                            {ESTADOS.map(e => (
                                <button
                                    key={e}
                                    onClick={() => setEstadoActivo(e)}
                                    className={`px-3 py-1 rounded-lg text-[11px] font-black uppercase tracking-wide transition-all ${
                                        estadoActivo === e
                                            ? 'bg-light-surface-3 dark:bg-surface-3 border border-brand-gold/30 text-brand-gold shadow-gold-sm'
                                            : 'text-light-ink-subtle dark:text-ink-subtle hover:bg-light-surface-3 dark:hover:bg-surface-3 hover:text-light-ink dark:hover:text-ink'
                                    }`}
                                >
                                    {e}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="ml-auto text-[10px] font-bold text-light-ink-ghost dark:text-ink-ghost">
                        {picksFiltrados.length} picks
                    </div>
                </div>
            </div>

            {/* ── Grid de picks ── */}
            <div className="max-w-6xl mx-auto px-6 py-8">
                {!isAuthenticated && (
                    <div className="mb-6 flex items-center gap-3 bg-brand-gold/5 border border-brand-gold/15 rounded-2xl px-5 py-4">
                        <Shield size={18} className="text-brand-gold shrink-0" />
                        <div>
                            <p className="text-sm font-black text-light-ink dark:text-ink">Algunos picks requieren sesión iniciada</p>
                            <p className="text-xs text-light-ink-subtle dark:text-ink-subtle font-medium">Los picks premium están disponibles solo para usuarios registrados.</p>
                        </div>
                    </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                    {picksFiltrados.map(pick => (
                        <PickCard key={pick.id} pick={pick} isAuthenticated={isAuthenticated} />
                    ))}
                </div>

                {picksFiltrados.length === 0 && (
                    <div className="text-center py-20">
                        <p className="text-4xl mb-3">🎯</p>
                        <p className="text-light-ink-subtle dark:text-ink-subtle font-bold text-sm">No hay picks con estos filtros</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default PicksZone;