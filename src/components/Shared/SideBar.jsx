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
    Lock, SettingsIcon, ShieldCheckIcon, UserPlusIcon
} from 'lucide-react';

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
                <span className="text-[10px] font-black text-brand-red tabular-nums tracking-tight leading-none">
                    {hora.slice(0, 5)}
                </span>
                <span className="text-[8px] font-bold text-gray-400 uppercase tracking-wide leading-none">
                    {now.toLocaleDateString('es-PE', { day: '2-digit', month: 'short' })}
                </span>
            </div>
        );
    }

    return (
        <div className="mt-1">
            <p className="text-[11px] font-black text-brand-red tabular-nums tracking-tight leading-none">{hora}</p>
            <p className="text-[9px] font-bold text-gray-400 uppercase tracking-wide leading-none mt-0.5">{fecha}</p>
        </div>
    );
};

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
                    { name: 'Listar Picks', link: '/picks/listar',    requiredPermission: 'pick.index'    },
                    { name: 'Categorías',   link: '/picks/categorias', requiredPermission: 'pick.categoria' },
                ],
            },
        ]
    },
    {
        groupName: 'Comunidad',
        items: [
            { section: 'Ranking',  link: '/ranking',  icon: ChartBarIcon                                     },
            { section: 'Usuarios', link: '/usuarios', icon: UsersIcon, requiredPermission: 'usuario.index'   },
        ]
    },
    {
        groupName: 'Administración',
        items: [
            { section: 'Roles y Permisos', icon: Lock,                      link: '/rol/listar',       requiredPermission: 'rol.index'       },
            { section: 'Auditoria',        icon: ClipboardDocumentListIcon, link: '/auditoria/listar', requiredPermission: 'auditoria.index'  },
            { section: 'Parámetros',       icon: SettingsIcon,              link: '/parametro/listar', requiredPermission: 'parametro.index'  },
        ]
    }
];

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

            <div
                className={`fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-opacity duration-300 md:hidden
                    ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}`}
                onClick={() => setIsOpen(false)}
            />

            <div
                className={`fixed left-0 top-0 bg-white border-r border-gray-100 shadow-sm z-40 transition-all duration-300 ease-in-out flex flex-col
                    ${isOpen ? 'translate-x-0 w-64' : '-translate-x-full'}
                    ${sidebarWidth} md:translate-x-0`}
                style={{ height: '100dvh' }}
            >
                {/* Botón colapsar PC */}
                <button
                    onClick={() => setIsCollapsed(!isCollapsed)}
                    className="hidden md:flex absolute -right-3.5 top-8 bg-white border border-gray-200 rounded-full p-1.5 shadow-md z-50 hover:bg-brand-red-light text-gray-600 hover:text-brand-red transition-all"
                >
                    <ChevronLeftIcon className={`w-4 h-4 transition-transform duration-300 ${isCollapsed ? 'rotate-180' : ''}`} />
                </button>

                {/* HEADER — misma altura que el topbar (h-14) */}
                <div className="flex items-center justify-center flex-shrink-0 border-b border-gray-100 h-14 relative bg-white">
                    <button onClick={() => setIsOpen(false)} className="md:hidden absolute right-3 top-3 p-1.5 text-gray-400 hover:text-gray-600 rounded-lg">
                        <XMarkIcon className="w-5 h-5" />
                    </button>

                    <div className={`hidden md:flex flex-col items-center gap-0.5 absolute transition-all duration-300 ${
                        isCollapsed ? 'opacity-100 scale-100 delay-100' : 'opacity-0 scale-50 pointer-events-none'
                    }`}>
                        <img src={logo} alt="Logo" className="w-8 h-8 object-contain" />
                        <LiveClock collapsed />
                    </div>

                    <div className={`flex items-center gap-2 overflow-hidden transition-all duration-300 whitespace-nowrap
                        ${isCollapsed ? 'md:w-0 md:opacity-0' : 'w-auto opacity-100'}`}>
                        <img src={logo} alt="Logo" className="w-7 h-7 object-contain flex-shrink-0" />
                        <div className="leading-tight">
                            <p className="font-black text-sm text-brand-red uppercase tracking-tight">TALARA</p>
                            <p className="font-bold text-[9px] text-gray-400 uppercase tracking-widest">Créditos e Inversiones</p>
                            <LiveClock />
                        </div>
                    </div>
                </div>

                {/* BODY */}
                <div className="flex-1 overflow-y-auto overflow-x-hidden py-3 hide-scrollbar px-2 space-y-3">
                    {userMenuGroups.map((group, gIndex) => (
                        <div key={gIndex}>
                            <div className={`px-3 mb-1 text-[9px] font-black text-gray-400 uppercase tracking-widest transition-all duration-300
                                ${isCollapsed ? 'md:opacity-0 md:h-0 md:mb-0 overflow-hidden' : 'opacity-100'}`}>
                                {group.groupName}
                            </div>

                            {isCollapsed && gIndex !== 0 && (
                                <div className="hidden md:block border-t border-gray-100 my-2 mx-3" />
                            )}

                            <div className="space-y-0.5">
                                {group.items.map((item, idx) => {
                                    const isActive      = isSectionActive(item);
                                    const isSubOpen     = item.subs && openSection === item.section;
                                    const IconComponent = item.icon || CubeIcon;
                                    const base     = "flex items-center flex-nowrap w-full px-3 py-2 rounded-xl transition-all duration-200 relative";
                                    const active   = "bg-brand-red text-white shadow-sm shadow-brand-red/20";
                                    const inactive = "text-gray-600 hover:bg-brand-red-light hover:text-brand-red";

                                    return (
                                        <div key={idx}>
                                            {item.subs ? (
                                                <>
                                                    <button
                                                        onClick={() => handleSectionClick(item.section)}
                                                        className={`${base} ${isActive && isCollapsed ? 'bg-brand-red-light text-brand-red' : (isActive ? active : inactive)}`}
                                                        title={isCollapsed ? item.section : ''}
                                                    >
                                                        <IconComponent className="h-4 w-4 flex-shrink-0 min-w-[16px]" />
                                                        <span className={`font-medium text-sm whitespace-nowrap overflow-hidden transition-all duration-300
                                                            ${isCollapsed ? 'md:w-0 md:opacity-0 md:ml-0' : 'md:w-auto md:opacity-100 ml-3'}`}>
                                                            {item.section}
                                                        </span>
                                                        <ChevronDownIcon className={`ml-auto h-3 w-3 transition-transform duration-300 flex-shrink-0
                                                            ${isSubOpen ? 'rotate-180' : ''}
                                                            ${isCollapsed ? 'md:hidden' : ''}`}
                                                        />
                                                    </button>
                                                    <div className={`overflow-hidden transition-all duration-300 ease-in-out
                                                        ${isSubOpen ? 'max-h-60 opacity-100 mt-0.5' : 'max-h-0 opacity-0'}
                                                        ${isCollapsed ? 'md:hidden' : ''}`}>
                                                        <ul className="ml-3 pl-3 border-l-2 border-brand-red/20 space-y-0.5 py-1">
                                                            {item.subs.map((sub, sIdx) => (
                                                                <li key={sIdx}>
                                                                    <Link
                                                                        to={sub.link}
                                                                        onClick={() => setIsOpen(false)}
                                                                        className={`block py-1.5 px-3 rounded-lg text-xs font-medium transition-all truncate
                                                                            ${location.pathname.startsWith(sub.link)
                                                                                ? 'text-brand-red bg-brand-red-light font-black'
                                                                                : 'text-gray-500 hover:text-brand-red hover:bg-brand-red-light'}`}
                                                                    >
                                                                        {sub.name}
                                                                    </Link>
                                                                </li>
                                                            ))}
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
                                                    <IconComponent className="h-4 w-4 flex-shrink-0 min-w-[16px]" />
                                                    <span className={`font-medium text-sm whitespace-nowrap overflow-hidden transition-all duration-300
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

                {/* FOOTER — solo logueado */}
                {isAuthenticated && (
                    <div className="p-3 border-t border-gray-100 flex-shrink-0 bg-white">
                        <button
                            onClick={() => setShowConfirm(true)}
                            className={`flex items-center w-full px-3 py-2 rounded-xl text-gray-500 hover:bg-red-50 hover:text-brand-red transition-all duration-200 ${isCollapsed ? 'md:justify-center' : ''}`}
                        >
                            <ArrowRightOnRectangleIcon className="h-4 w-4 flex-shrink-0 min-w-[16px]" />
                            <span className={`whitespace-nowrap overflow-hidden transition-all duration-300 font-medium text-sm
                                ${isCollapsed ? 'md:w-0 md:opacity-0 md:ml-0' : 'md:w-auto md:opacity-100 ml-3'}`}>
                                Salir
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