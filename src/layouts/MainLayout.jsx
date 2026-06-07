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
        <div className="min-h-screen flex overflow-hidden bg-slate-50">

            {/* ── Sidebar siempre visible ── */}
            <Sidebar
                isCollapsed={isCollapsed}
                setIsCollapsed={setIsCollapsed}
                isOpen={isMobileSidebarOpen}
                setIsOpen={setIsMobileSidebarOpen}
            />

            {/* ── Contenido principal ── */}
            <main className={`flex flex-col flex-1 min-w-0 w-0 h-screen overflow-hidden transition-all duration-300 ${isCollapsed ? 'md:ml-20' : 'md:ml-72'}`}>

                {/* ── Topbar ── */}
                <header className="flex items-center justify-between px-4 sm:px-6 h-14 bg-white border-b border-gray-100 shadow-sm sticky top-0 z-30 flex-shrink-0">

                    {/* Hamburguesa móvil */}
                    <button
                        onClick={() => setIsMobileSidebarOpen(true)}
                        className="md:hidden p-2 text-gray-500 hover:text-brand-red hover:bg-brand-red-light rounded-xl transition-all"
                    >
                        <Bars3Icon className="h-5 w-5" />
                    </button>

                    {/* Logo centrado móvil */}
                    <div className="md:hidden absolute left-1/2 -translate-x-1/2 flex items-center gap-2">
                        <img src={logo} alt="Logo" className="h-6 w-6 object-contain" />
                        <span className="font-black text-brand-red text-sm uppercase tracking-tight">TALARA</span>
                    </div>

                    {/* Spacer desktop */}
                    <div className="hidden md:block" />

                    {/* Derecha */}
                    {isAuthenticated ? (
                        <div className="flex items-center gap-3">
                            <div className="hidden sm:block text-right leading-tight">
                                <p className="text-xs font-black text-slate-800 uppercase">{userData?.name}</p>
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{userData?.role}</p>
                            </div>
                            <div className="h-8 w-8 bg-brand-red rounded-xl flex items-center justify-center text-white text-xs font-black uppercase shadow-sm">
                                {userData?.name?.charAt(0) || 'U'}
                            </div>
                        </div>
                    ) : (
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => setShowModal(true)}
                                className="bg-brand-red hover:bg-red-700 text-white text-xs font-black uppercase tracking-wider px-5 py-2 rounded-xl shadow-md transition-all hover:-translate-y-0.5"
                            >
                                Iniciar Sesión
                            </button>
                        </div>
                    )}
                </header>

                {/* ── Área de contenido ── */}
                <div className="flex-1 overflow-x-hidden overflow-y-auto bg-slate-50">
                    <Outlet />
                </div>
            </main>

            {/* ── Modal Login ── */}
            {showModal && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
                    onClick={(e) => e.target === e.currentTarget && closeModal()}
                >
                    <div className="w-full max-w-[420px] bg-white rounded-[2rem] shadow-2xl p-8 sm:p-10 relative">
                        <button
                            onClick={closeModal}
                            className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-all"
                        >
                            <X size={18} />
                        </button>
                        <div className="flex flex-col items-center mb-8">
                            <div className="h-16 w-16 bg-white rounded-2xl shadow-lg border border-gray-100 p-2 mb-4">
                                <img src={logo} alt="Logo" className="h-full w-full object-contain" />
                            </div>
                            <h1 className="text-xl font-black text-slate-800 tracking-tight">Talara</h1>
                            <p className="text-[10px] font-black text-red-500 tracking-[0.3em] uppercase">Créditos e Inversiones</p>
                        </div>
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
            )}
        </div>
    );
};

export default MainLayout;