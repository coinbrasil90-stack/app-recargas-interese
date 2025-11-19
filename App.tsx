
import React from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Layout/Navbar';
import { Home } from './pages/Home';
import { Dashboard } from './pages/Dashboard';
import { Login } from './pages/Login';
import { History } from './pages/History';
import { Admin } from './pages/Admin';
import { MusicPlayer } from './components/ui/MusicPlayer';
import { LiveNotifications } from './components/ui/LiveNotifications';

// Wrapper to conditionally render Navbar
const Layout = ({ children }: { children?: React.ReactNode }) => {
  const location = useLocation();
  const isAuthPage = location.pathname === '/login';
  const isAdminPage = location.pathname === '/admin';

  // Standalone pages do not show the main site Navbar/Footer
  const isStandalone = isAuthPage || isAdminPage;

  return (
    <div className="min-h-screen bg-black text-gray-100 font-sans selection:bg-neon selection:text-black">
      {!isStandalone && <Navbar />}
      <main>{children}</main>
      
      {/* Background Music Player */}
      <MusicPlayer />

      {/* Live Notifications */}
      {!isAdminPage && <LiveNotifications />}

      {!isStandalone && (
        <footer className="bg-black border-t border-gray-900 py-12 mt-12">
            <div className="max-w-7xl mx-auto px-4 text-center">
                <p className="text-gray-500 mb-4">&copy; 2024 RecargaOne. Todos os direitos reservados.</p>
                <div className="flex justify-center gap-6 text-sm text-gray-600">
                    <a href="#" className="hover:text-neon">Termos de Uso</a>
                    <a href="#" className="hover:text-neon">Privacidade</a>
                    <a href="#" className="hover:text-neon">Ajuda</a>
                </div>
            </div>
        </footer>
      )}
    </div>
  );
};

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/login" element={<Login />} />
          <Route path="/history" element={<History />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
