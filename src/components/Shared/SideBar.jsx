import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
    HomeIcon, ChartPieIcon, UsersIcon,
    ArrowRightOnRectangleIcon, CubeIcon,
    ClipboardDocumentListIcon, XMarkIcon
} from '@heroicons/react/24/outline';
import ConfirmModal from 'components/Shared/Modals/ConfirmModal';
import { useAuth } from 'context/AuthContext';
import logo from 'assets/img/logo.png';
import {
    ChartBarIcon, ChevronDownIcon, ChevronLeftIcon,
    Lock, SettingsIcon, UserPlusIcon
} from 'lucide-react';

/* ─── Live Clock ─────────────────────────────────────────── */
const LiveClock = ({ collapsed = false }) => {
    const [now, setNow] = useState(new Date());
    const timerRef = useRef(null);

    useEffect(() => {
        timerRef.current = setInterval(() => setNow(new Date()), 1000);
        return () => clearInterval(timerRef.current);
    }, []);

    const hora  = now.toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
    const fecha = now.toLocaleDateString('es-PE', { day: '2-digit', month: 'short', year: 'numeric' });

    if (collapsed) {
        return (
            <div className="flex flex-col items-center gap-0.5 mt-1">
                <span className="text-[10px] font-bold text-brand-gold tabular-nums tracking-tight leading-none">
                    {hora.slice(0, 5)}
                </span>
                <span className="text-[8px] font-medium text-light-ink-subtle dark:text-ink-subtle uppercase tracking-wide leading-none">
                    {now.toLocaleDateString('es-PE', { day: '2-digit', month: 'short' })}
                </span>
            </div>
        );
    }

    return (
        <div className="mt-0.5">
            <p className="text-[11px] font-bold text-brand-gold tabular-nums tracking-tight leading-none">{hora}</p>
            <p className="text-[9px] font-medium text-light-ink-subtle dark:text-ink-subtle uppercase tracking-wide leading-none mt-0.5">{fecha}</p>
        </div>
    );
};

/* ─── Menu ───────────────────────────────────────────────── */
export const MENU_GROUPS = [
    {
        groupName: 'Principal',
        items: [
            { section: 'Inicio', link: '/', icon: HomeIcon },
        ]
    },
    {
        groupName: 'Picks',
        items: [
            { section: 'Ver Picks',   link: '/picks',         icon: ChartPieIcon                                    },
            { section: 'Mis Picks',   link: '/picks/mis',     icon: ChartBarIcon,  requiredPermission: 'pick.mis'   },
            { section: 'Subir Pick',  link: '/picks/agregar', icon: UserPlusIcon,  requiredPermission: 'pick.store' },
            {
                section: 'Gestión', icon: CubeIcon,
                subs: [
                    { name: 'Listar Picks', link: '/picks/listar',     requiredPermission: 'pick.index'     },
                    { name: 'Categorías',   link: '/picks/categorias', requiredPermission: 'pick.categoria' },
                ],
            },
        ]
    },
    {
        groupName: 'Comunidad',
        items: [
            { section: 'Ranking',  link: '/ranking',  icon: ChartBarIcon                                    },
            { section: 'Usuarios', link: '/usuarios', icon: UsersIcon, requiredPermission: 'usuario.index' },
        ]
    },
    {
        groupName: 'Administración',
        items: [
            { section: 'Roles y Permisos', icon: Lock,                      link: '/rol/listar',       requiredPermission: 'rol.index'      },
            { section: 'Auditoria',        icon: ClipboardDocumentListIcon, link: '/auditoria/listar', requiredPermission: 'auditoria.index' },
            { section: 'Parámetros',       icon: SettingsIcon,              link: '/parametro/listar', requiredPermission: 'parametro.index' },
        ]
    }
];

/* ─── Sidebar ────────────────────────────────────────────── */
const Sidebar = ({ isCollapsed, setIsCollapsed, isOpen, setIsOpen }) => {
    const [openSection, setOpenSection] = useState(null);
    const [showConfirm, setShowConfirm] = useState(false);
    const location = useLocation();
    const { isAuthenticated, can, logout } = useAuth();

    const handleLogout = () => { logout(); setShowConfirm(false); };

    const userMenuGroups = useMemo(() => {
        return MENU_GROUPS.map(group => {
            const filteredItems = group.items.map(item => {
                if (item.subs) {
                    const visibleSubs = item.subs.filter(sub => !sub.requiredPermission || can(sub.requiredPermission));
                    return { ...item, subs: visibleSubs };
                }
                return item;
            }).filter(item => {
                if (item.subs) return item.subs.length > 0;
                if (!item.requiredPermission) return true;
                return can(item.requiredPermission);
            });
            return { ...group, items: filteredItems };
        }).filter(group => group.items.length > 0);
    }, [can]);

    const handleSectionClick = (section) => {
        if (isCollapsed && window.innerWidth >= 768) {
            setIsCollapsed(false);
            setOpenSection(section);
        } else {
            setOpenSection(prev => prev === section ? null : section);
        }
    };

    const isSectionActive = useCallback((item) => {
        if (item.subs) return item.subs.some(sub => location.pathname.startsWith(sub.link));
        if (item.link) return item.link === '/' ? location.pathname === '/' : location.pathname.startsWith(item.link);
        return false;
    }, [location.pathname]);

    useEffect(() => {
        if (openSection === null) {
            for (const group of userMenuGroups) {
                const activeItem = group.items.find(item => isSectionActive(item));
                if (activeItem?.subs) {
                    setOpenSection(activeItem.section);
                    break;
                }
            }
        }
    }, [location.pathname, userMenuGroups, isSectionActive, openSection]);

    useEffect(() => {
        document.body.style.overflow = isOpen ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [isOpen]);

    const sidebarWidth = isCollapsed ? 'md:w-20' : 'md:w-64';

    return (
        <>
            <style>{`
                .hide-scrollbar::-webkit-scrollbar { display: none; }
                .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
            `}</style>

            {/* Overlay móvil */}
            <div
                className={`fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity duration-300 md:hidden
                    ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}`}
                onClick={() => setIsOpen(false)}
            />

            {/* Panel */}
            <div
                className={`fixed left-0 top-0 z-40 flex flex-col transition-all duration-300 ease-in-out
                    bg-light-surface-1 dark:bg-surface-1
                    border-r border-light-surface-border dark:border-surface-border
                    ${isOpen ? 'translate-x-0 w-64' : '-translate-x-full'}
                    ${sidebarWidth} md:translate-x-0`}
                style={{ height: '100dvh' }}
            >
                {/* Línea dorada lateral derecha */}
                <div className="absolute top-0 right-0 w-[1px] h-full bg-gradient-to-b from-brand-gold/20 via-brand-gold/5 to-transparent pointer-events-none" />

                {/* Botón colapsar PC */}
                <button
                    onClick={() => setIsCollapsed(!isCollapsed)}
                    className="hidden md:flex absolute -right-3.5 top-8 bg-light-surface-1 dark:bg-surface-2 border border-light-surface-border dark:border-surface-border rounded-full p-1.5 shadow-luxury-light dark:shadow-luxury z-50 hover:border-brand-gold/40 text-light-ink-subtle dark:text-ink-subtle hover:text-brand-gold transition-all duration-200"
                >
                    <ChevronLeftIcon className={`w-3.5 h-3.5 transition-transform duration-300 ${isCollapsed ? 'rotate-180' : ''}`} />
                </button>

                {/* HEADER */}
                <div className="flex items-center justify-center flex-shrink-0 border-b border-light-surface-border dark:border-surface-border h-20 relative bg-light-surface-1 dark:bg-surface-1 transition-colors duration-300">
                    <div className="absolute bottom-0 left-4 right-4 h-[1px] bg-gradient-to-r from-transparent via-brand-gold/20 to-transparent" />

                    <button onClick={() => setIsOpen(false)} className="md:hidden absolute right-3 top-3 p-1.5 text-light-ink-subtle dark:text-ink-subtle hover:text-light-ink-muted dark:hover:text-ink-muted rounded-lg transition-colors">
                        <XMarkIcon className="w-5 h-5" />
                    </button>

                    {/* Collapsed */}
                    <div className={`hidden md:flex flex-col items-center gap-0.5 absolute transition-all duration-300 ${
                        isCollapsed ? 'opacity-100 scale-100 delay-100' : 'opacity-0 scale-75 pointer-events-none'
                    }`}>
                        <img src={logo} alt="Logo" className="w-11 h-11 object-contain" />
                        <LiveClock collapsed />
                    </div>

                    {/* Expanded */}
                    <div className={`flex items-center gap-2.5 overflow-hidden transition-all duration-300 whitespace-nowrap
                        ${isCollapsed ? 'md:w-0 md:opacity-0' : 'w-auto opacity-100'}`}>
                        <img src={logo} alt="Logo" className="w-20 h-20 object-contain flex-shrink-0" />
                        <div className="leading-tight">
                            <p className="font-display font-bold text-sm text-light-ink dark:text-ink uppercase tracking-widest">PICKZONE</p>
                            <p className="font-sans font-medium text-[9px] text-light-ink-subtle dark:text-ink-subtle uppercase tracking-widest">Tu plataforma de picks</p>
                            <LiveClock />
                        </div>
                    </div>
                </div>

                {/* BODY */}
                <div className="flex-1 overflow-y-auto overflow-x-hidden py-4 hide-scrollbar px-2.5 space-y-4">
                    {userMenuGroups.map((group, gIndex) => (
                        <div key={gIndex}>
                            <div className={`px-2 mb-2 flex items-center gap-2 transition-all duration-300
                                ${isCollapsed ? 'md:opacity-0 md:h-0 md:mb-0 overflow-hidden' : 'opacity-100'}`}>
                                <span className="text-[9px] font-bold text-light-ink-ghost dark:text-ink-ghost uppercase tracking-[0.2em]">{group.groupName}</span>
                                <div className="flex-1 h-[1px] bg-light-surface-border dark:bg-surface-border" />
                            </div>

                            {isCollapsed && gIndex !== 0 && (
                                <div className="hidden md:block border-t border-light-surface-border dark:border-surface-border my-2 mx-2" />
                            )}

                            <div className="space-y-0.5">
                                {group.items.map((item, idx) => {
                                    const isActive      = isSectionActive(item);
                                    const isSubOpen     = item.subs && openSection === item.section;
                                    const IconComponent = item.icon || CubeIcon;

                                    const base     = "flex items-center flex-nowrap w-full px-3 py-2.5 rounded-xl transition-all duration-200 relative";
                                    const active   = "bg-light-surface-3 dark:bg-surface-3 text-light-ink dark:text-ink shadow-inner-sm-light dark:shadow-inner-sm";
                                    const inactive = "text-light-ink-subtle dark:text-ink-subtle hover:text-light-ink dark:hover:text-ink hover:bg-light-surface-2 dark:hover:bg-surface-2";

                                    return (
                                        <div key={idx}>
                                            {item.subs ? (
                                                <>
                                                    <button
                                                        onClick={() => handleSectionClick(item.section)}
                                                        className={`${base} ${isActive ? active : inactive}`}
                                                        title={isCollapsed ? item.section : ''}
                                                    >
                                                        {isActive && (
                                                            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[2px] h-4 bg-brand-gold rounded-full" />
                                                        )}
                                                        <IconComponent className={`h-4 w-4 flex-shrink-0 min-w-[16px] transition-colors ${isActive ? 'text-brand-gold' : ''}`} />
                                                        <span className={`font-sans font-medium text-[13px] whitespace-nowrap overflow-hidden transition-all duration-300
                                                            ${isCollapsed ? 'md:w-0 md:opacity-0 md:ml-0' : 'md:w-auto md:opacity-100 ml-3'}`}>
                                                            {item.section}
                                                        </span>
                                                        <ChevronDownIcon className={`ml-auto h-3 w-3 transition-transform duration-300 flex-shrink-0 text-light-ink-subtle dark:text-ink-subtle
                                                            ${isSubOpen ? 'rotate-180' : ''}
                                                            ${isCollapsed ? 'md:hidden' : ''}`}
                                                        />
                                                    </button>
                                                    <div className={`overflow-hidden transition-all duration-300 ease-in-out
                                                        ${isSubOpen ? 'max-h-60 opacity-100 mt-0.5' : 'max-h-0 opacity-0'}
                                                        ${isCollapsed ? 'md:hidden' : ''}`}>
                                                        <ul className="ml-4 pl-3 border-l border-light-surface-border dark:border-surface-border space-y-0.5 py-1">
                                                            {item.subs.map((sub, sIdx) => {
                                                                const subActive = location.pathname.startsWith(sub.link);
                                                                return (
                                                                    <li key={sIdx}>
                                                                        <Link
                                                                            to={sub.link}
                                                                            onClick={() => setIsOpen(false)}
                                                                            className={`flex items-center gap-2 py-2 px-3 rounded-lg text-[12px] font-medium transition-all
                                                                                ${subActive
                                                                                    ? 'text-brand-gold bg-light-surface-3 dark:bg-surface-3 font-semibold'
                                                                                    : 'text-light-ink-subtle dark:text-ink-subtle hover:text-light-ink dark:hover:text-ink hover:bg-light-surface-2 dark:hover:bg-surface-2'}`}
                                                                        >
                                                                            {subActive && <div className="w-1 h-1 rounded-full bg-brand-gold flex-shrink-0" />}
                                                                            {sub.name}
                                                                        </Link>
                                                                    </li>
                                                                );
                                                            })}
                                                        </ul>
                                                    </div>
                                                </>
                                            ) : (
                                                <Link
                                                    to={item.link}
                                                    onClick={() => setIsOpen(false)}
                                                    className={`${base} ${isActive ? active : inactive}`}
                                                    title={isCollapsed ? item.section : ''}
                                                >
                                                    {isActive && (
                                                        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[2px] h-4 bg-brand-gold rounded-full" />
                                                    )}
                                                    <IconComponent className={`h-4 w-4 flex-shrink-0 min-w-[16px] transition-colors ${isActive ? 'text-brand-gold' : ''}`} />
                                                    <span className={`font-sans font-medium text-[13px] whitespace-nowrap overflow-hidden transition-all duration-300
                                                        ${isCollapsed ? 'md:w-0 md:opacity-0 md:ml-0' : 'md:w-auto md:opacity-100 ml-3'}`}>
                                                        {item.section}
                                                    </span>
                                                </Link>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>

                {/* FOOTER */}
                {isAuthenticated && (
                    <div className="p-3 border-t border-light-surface-border dark:border-surface-border flex-shrink-0 bg-light-surface-1 dark:bg-surface-1 transition-colors duration-300">
                        <button
                            onClick={() => setShowConfirm(true)}
                            className={`flex items-center w-full px-3 py-2.5 rounded-xl text-light-ink-subtle dark:text-ink-subtle hover:bg-light-surface-3 dark:hover:bg-surface-3 hover:text-brand-red transition-all duration-200 ${isCollapsed ? 'md:justify-center' : ''}`}
                        >
                            <ArrowRightOnRectangleIcon className="h-4 w-4 flex-shrink-0 min-w-[16px] transition-colors" />
                            <span className={`whitespace-nowrap overflow-hidden transition-all duration-300 font-sans font-medium text-[13px]
                                ${isCollapsed ? 'md:w-0 md:opacity-0 md:ml-0' : 'md:w-auto md:opacity-100 ml-3'}`}>
                                Cerrar sesión
                            </span>
                        </button>
                    </div>
                )}
            </div>

            {showConfirm && (
                <ConfirmModal
                    message="¿Deseas cerrar sesión del sistema?"
                    onConfirm={handleLogout}
                    onCancel={() => setShowConfirm(false)}
                />
            )}
        </>
    );
};

export default Sidebar;