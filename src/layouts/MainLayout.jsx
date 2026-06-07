import React, { useState, useMemo } from 'react';
import { Outlet } from 'react-router-dom';
import { useAuth } from 'context/AuthContext';
import Sidebar from 'components/Shared/SideBar';
import authService from 'services/authService';
import { notify } from 'components/Shared/Notificaciones/ToastNotification';
import LoginForm from 'components/Shared/Formularios/Auth/Login/LoginForm';
import ForgotPasswordForm from 'components/Shared/Formularios/Auth/Login/ForgotPasswordForm';
import LoadingScreen from 'components/Shared/LoadingScreen';
import jwtUtils from 'utilities/Token/jwtUtils';
import logo from 'assets/img/logo.png';
import { X } from 'lucide-react';
import { Bars3Icon } from '@heroicons/react/24/outline';
import ThemeToggle from 'components/Shared/ThemeToggle';

const MainLayout = () => {
    const { isAuthenticated, login } = useAuth();

    const [isCollapsed,         setIsCollapsed]         = useState(false);
    const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
    const [showModal,           setShowModal]           = useState(false);
    const [showForgotPassword,  setShowForgotPassword]  = useState(false);
    const [username,            setUsername]            = useState('');
    const [password,            setPassword]            = useState('');
    const [usernameReset,       setUsernameReset]       = useState('');
    const [rememberMe,          setRememberMe]          = useState(false);
    const [loading,             setLoading]             = useState(false);

    const token    = jwtUtils.getAccessTokenFromCookie();
    const userData = useMemo(() => {
        if (!token) return null;
        return {
            name:     jwtUtils.getName(token),
            role:     jwtUtils.getUserRole(token),
            username: jwtUtils.getUsername(token),
        };
    }, [token]);

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const result       = await authService.login(username, password, rememberMe);
            const access_token = result.data ? result.data.access_token : result.access_token;
            if (!access_token) throw new Error('No se pudo obtener el token.');
            document.cookie = `access_token=${access_token}; path=/; Secure; SameSite=Strict`;
            login();
            notify.success('¡Bienvenido!');
            closeModal();
        } catch (error) {
            notify.error(error.response?.data?.message || error.message || 'Credenciales inválidas');
        } finally {
            setLoading(false);
        }
    };

    const handleForgotPassword = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const result = await authService.forgotPassword(usernameReset);
            notify.success(result.message || 'Solicitud enviada.');
            setUsernameReset('');
            setShowForgotPassword(false);
        } catch (error) {
            notify.error(error.response?.data?.message || 'Error al solicitar recuperación.');
        } finally {
            setLoading(false);
        }
    };

    const closeModal = () => {
        setShowModal(false);
        setShowForgotPassword(false);
        setUsername('');
        setPassword('');
        setUsernameReset('');
    };

    return (
        <div className="min-h-screen flex overflow-hidden bg-light-surface dark:bg-surface transition-colors duration-300">

            <Sidebar
                isCollapsed={isCollapsed}
                setIsCollapsed={setIsCollapsed}
                isOpen={isMobileSidebarOpen}
                setIsOpen={setIsMobileSidebarOpen}
            />

            <main className={`flex flex-col flex-1 min-w-0 w-0 h-screen overflow-hidden transition-all duration-300 ${isCollapsed ? 'md:ml-20' : 'md:ml-64'}`}>

                {/* ── Topbar ── */}
                <header className="relative flex items-center justify-between px-4 sm:px-6 h-14
                    bg-light-surface-1 dark:bg-surface-1
                    border-b border-light-surface-border dark:border-surface-border
                    sticky top-0 z-30 flex-shrink-0
                    shadow-luxury-light dark:shadow-luxury
                    transition-colors duration-300">

                    <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-brand-gold/40 to-transparent" />

                    {/* Hamburguesa móvil */}
                    <button
                        onClick={() => setIsMobileSidebarOpen(true)}
                        className="md:hidden p-2 text-light-ink-subtle dark:text-ink-subtle hover:text-brand-gold hover:bg-light-surface-3 dark:hover:bg-surface-3 rounded-xl transition-all"
                    >
                        <Bars3Icon className="h-5 w-5" />
                    </button>

                    {/* Logo centrado móvil */}
                    <div className="md:hidden absolute left-1/2 -translate-x-1/2 flex items-center gap-2">
                        <img src={logo} alt="Logo" className="h-6 w-6 object-contain" />
                        <span className="font-display font-bold text-light-ink dark:text-ink text-sm uppercase tracking-widest">PICKZONE</span>
                    </div>

                    <div className="hidden md:block" />

                    {/* Derecha: toggle + user */}
                    <div className="flex items-center gap-2">
                        <ThemeToggle />

                        {isAuthenticated ? (
                            <div className="flex items-center gap-3">
                                <div className="hidden sm:block text-right leading-tight">
                                    <p className="text-xs font-bold text-light-ink dark:text-ink uppercase tracking-wider">{userData?.name}</p>
                                    <p className="text-[10px] font-medium text-brand-gold uppercase tracking-widest">{userData?.role}</p>
                                </div>
                                <div className="relative">
                                    <div className="absolute inset-0 rounded-xl bg-gold-gradient opacity-20 blur-sm" />
                                    <div className="relative h-8 w-8 bg-light-surface-3 dark:bg-surface-3 border border-brand-gold/30 rounded-xl flex items-center justify-center text-brand-gold text-xs font-black uppercase shadow-gold-sm">
                                        {userData?.name?.charAt(0) || 'U'}
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <button
                                onClick={() => setShowModal(true)}
                                className="relative group overflow-hidden bg-light-surface-3 dark:bg-surface-3 border border-brand-gold/25 hover:border-brand-gold/50 text-brand-gold text-xs font-bold uppercase tracking-widest px-5 py-2 rounded-xl transition-all duration-300 shadow-gold-sm hover:shadow-gold-md"
                            >
                                <span className="relative z-10">Iniciar Sesión</span>
                                <div className="absolute inset-0 bg-gold-gradient opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
                            </button>
                        )}
                    </div>
                </header>

                <div className="flex-1 overflow-x-hidden overflow-y-auto bg-light-surface dark:bg-surface transition-colors duration-300">
                    <Outlet />
                </div>
            </main>

            {/* ── Modal Login ── */}
            {showModal && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 dark:bg-black/80 backdrop-blur-md"
                    onClick={(e) => e.target === e.currentTarget && closeModal()}
                >
                    <div className="absolute inset-0 pointer-events-none">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-gold/5 rounded-full blur-3xl" />
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-brand-red/8 rounded-full blur-2xl" />
                    </div>

                    <div className="relative w-full max-w-[420px] animate-fade-up">
                        <div className="absolute -inset-[1px] rounded-3xl bg-gradient-to-b from-brand-gold/30 via-brand-gold/10 to-transparent" />

                        <div className="relative bg-light-surface-1 dark:bg-surface-1 rounded-3xl shadow-luxury-lg-light dark:shadow-luxury-lg p-8 sm:p-10 transition-colors duration-300">
                            <div className="absolute top-0 left-8 right-8 h-[1px] bg-gradient-to-r from-transparent via-brand-gold/50 to-transparent" />
                            <div className="absolute inset-0 rounded-3xl bg-noise opacity-100 pointer-events-none" />

                            <button
                                onClick={closeModal}
                                className="absolute top-4 right-4 p-2 text-light-ink-subtle dark:text-ink-subtle hover:text-light-ink-muted dark:hover:text-ink-muted hover:bg-light-surface-3 dark:hover:bg-surface-3 rounded-xl transition-all z-10"
                            >
                                <X size={16} />
                            </button>

                            <div className="relative flex flex-col items-center mb-8 z-10">
                                <div className="relative mb-4">
                                    <div className="absolute inset-0 bg-gold-gradient opacity-20 rounded-2xl blur-md" />
                                    <div className="relative h-16 w-16 bg-light-surface-2 dark:bg-surface-2 border border-brand-gold/20 rounded-2xl p-3 shadow-gold-sm">
                                        <img src={logo} alt="Logo" className="h-full w-full object-contain" />
                                    </div>
                                </div>
                                <h1 className="font-display text-2xl font-bold text-light-ink dark:text-ink tracking-tight">PickZone</h1>
                                <p className="text-[10px] font-bold text-brand-gold tracking-[0.4em] uppercase mt-0.5">
                                    Tu plataforma de picks
                                </p>
                            </div>

                            <div className="relative z-10">
                                {loading ? (
                                    <div className="flex justify-center items-center h-48"><LoadingScreen /></div>
                                ) : showForgotPassword ? (
                                    <ForgotPasswordForm
                                        username={usernameReset}
                                        setUsername={setUsernameReset}
                                        handleForgotPassword={handleForgotPassword}
                                        setShowForgotPassword={setShowForgotPassword}
                                    />
                                ) : (
                                    <LoginForm
                                        username={username}
                                        setUsername={setUsername}
                                        password={password}
                                        setPassword={setPassword}
                                        handleLogin={handleLogin}
                                        rememberMe={rememberMe}
                                        setRememberMe={setRememberMe}
                                        setShowForgotPassword={setShowForgotPassword}
                                    />
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MainLayout;