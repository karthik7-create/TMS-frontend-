import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import './App.css';

/**
 * Inner app shell with header (only shown when authenticated).
 */
const AppShell = () => {
    const { isAuthenticated, user, logout } = useAuth();

    return (
        <div className="app">
            {isAuthenticated && (
                <header className="app-header">
                    <div className="app-header-content">
                        <div className="app-header-top">
                            <div>
                                <h1 className="app-title">
                                    <span className="app-title-icon">📋</span>
                                    Task Manager
                                </h1>
                                <p className="app-subtitle">Organize, track, and manage your tasks efficiently</p>
                            </div>
                            <div className="app-user-section">
                                <span className="app-user-name">👤 {user?.fullName}</span>
                                <button className="app-signout-btn" onClick={logout}>
                                    Sign Out
                                </button>
                            </div>
                        </div>
                    </div>
                </header>
            )}

            <main className="app-main">
                <Routes>
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route
                        path="/"
                        element={
                            <ProtectedRoute>
                                <Home />
                            </ProtectedRoute>
                        }
                    />
                </Routes>
            </main>
        </div>
    );
};

/**
 * Root application component with providers.
 */
const App = () => {
    return (
        <BrowserRouter>
            <AuthProvider>
                <AppShell />
            </AuthProvider>
        </BrowserRouter>
    );
};

export default App;
