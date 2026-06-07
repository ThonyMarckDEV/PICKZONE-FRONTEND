import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './index.css';
import 'react-toastify/dist/ReactToastify.css';

// Layout universal (siempre visible, logueado o no)
import MainLayout from 'layouts/MainLayout';

// Errors
import ErrorPage404 from 'components/ErrorPage404';
import ErrorPage401 from 'components/ErrorPage401';

// Landing / Home
import LandingHome from 'pages/home/Home';

// Producto
import AgregarProducto from 'pages/Producto/Store';
import EditarProducto  from 'pages/Producto/Update';
import ListarProducto  from 'pages/Producto/Index';

// Rol
import ListarRoles from 'pages/Rol/Index';

// Utilities
import ProtectedRoute from 'utilities/ProtectedRoutes/ProtectedRoute';

// Context
import { AuthProvider } from 'context/AuthContext';
import { ThemeProvider } from 'context/ThemeContext';

function AppContent() {
    return (
        <Routes>
            {/* MainLayout siempre envuelve todo — logueado o no */}
            <Route element={<MainLayout />}>

                {/* Pública — landing con modal de login */}
                <Route path="/" element={<LandingHome />} />

                {/* Protegidas */}
                <Route path="/producto/agregar"    element={<ProtectedRoute requiredPermission="producto.store"  element={<AgregarProducto />} />} />
                <Route path="/producto/editar/:id" element={<ProtectedRoute requiredPermission="producto.update" element={<EditarProducto />}  />} />
                <Route path="/producto/listar"     element={<ProtectedRoute requiredPermission="producto.index"  element={<ListarProducto />}  />} />
                <Route path="/rol/listar"          element={<ProtectedRoute requiredPermission="rol.index"       element={<ListarRoles />}     />} />

            </Route>

            {/* Errores fuera del layout */}
            <Route path="/401" element={<ErrorPage401 />} />
            <Route path="*"    element={<ErrorPage404 />} />
        </Routes>
    );
}

function App() {
    return (
        <ThemeProvider>
            <AuthProvider>
                <Router>
                    <AppContent />
                </Router>
            </AuthProvider>
        </ThemeProvider>
    );
}

export default App;