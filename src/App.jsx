import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { login, logout } from './store/authSlice';
import Dashboard from './pages/Dashboard';
import OnboardingForm from './components/OnboardingForm';

// Role-based Access Guard
const ProtectedRoute = ({ children }) => {
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  return isAuthenticated ? children : <Navigate to="/login" />;
};

function App() {
  const dispatch = useDispatch();
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

  const handleMockLogin = () => {
    dispatch(login({ user: 'John Doe', role: 'user' }));
  };

  return (
    <Router>
      <div className="min-h-screen bg-[conic-gradient(at_top_right,_var(--tw-gradient-stops))] from-slate-100 via-blue-50 to-slate-100 text-slate-800 font-sans selection:bg-blue-200">
        <nav className="px-6 py-4 bg-white/70 backdrop-blur-lg border-b border-white/50 shadow-sm sticky top-0 z-50 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-tr from-blue-600 to-emerald-400 rounded-lg shadow-md flex items-center justify-center text-white font-bold">V</div>
            <h1 className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-emerald-500 tracking-tight">VitalSync</h1>
          </div>
          {isAuthenticated && (
            <button onClick={() => dispatch(logout())} className="bg-white text-slate-600 hover:text-red-500 font-semibold px-5 py-2 rounded-full shadow-sm border border-slate-200 hover:border-red-200 hover:shadow-md transition-all duration-300 text-sm">Logout</button>
          )}
        </nav>

        <main className="p-6 max-w-7xl mx-auto">
          <Routes>
            <Route path="/login" element={
              isAuthenticated ? <Navigate to="/dashboard" replace /> : (
                <div className="flex items-center justify-center min-h-[75vh]">
                  <div className="bg-white/60 backdrop-blur-xl p-10 rounded-[2rem] shadow-2xl border border-white/50 text-center max-w-md w-full animate-fade-in-up">
                    <div className="w-20 h-20 bg-gradient-to-tr from-blue-500 to-emerald-400 rounded-2xl mx-auto mb-6 shadow-lg flex items-center justify-center text-white text-3xl">✨</div>
                    <h2 className="text-3xl font-bold mb-2 text-slate-800">Welcome Back</h2>
                    <p className="text-slate-500 mb-8 font-medium">Sign in to track your vitals & health goals</p>
                    <button onClick={handleMockLogin} className="w-full bg-gradient-to-r from-blue-600 to-emerald-500 text-white font-bold px-6 py-4 rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.02] transform transition-all duration-300">Start Tracking Now</button>
                  </div>
                </div>
              )
            } />
            
            <Route path="/onboarding" element={
              <ProtectedRoute>
                <OnboardingForm />
              </ProtectedRoute>
            } />
            
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } />
            
            {/* Fallback routing */}
            <Route path="*" element={<Navigate to={isAuthenticated ? "/dashboard" : "/login"} />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
