import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { BrainCircuit, Activity, LogOut, Zap, BarChart3 } from 'lucide-react';



export const Sidebar = () => {
    const { logout, user } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <aside className="sidebar h-full flex flex-col">
            {/* AI-Powered Branding */}
            <div className="sidebar-brand-container">
                <div className="sidebar-brand">
                    <div className="brand-icon-wrapper">
                        <BrainCircuit size={32} className="brand-icon" />
                        <Zap size={16} className="brand-sparkle" />
                    </div>
                    <div className="brand-text">
                        <span className="brand-name">CrmAI</span>
                        <span className="brand-tagline">AI-Powered</span>
                    </div>
                </div>
            </div>

            {/* User Profile */}
            <div className="user-profile-card">
                <div className="user-avatar">
                    <span className="avatar-text">{user?.fullName?.charAt(0) || 'U'}</span>
                    <div className="status-indicator"></div>
                </div>
                <div className="user-info">
                    <div className="user-name">{user?.fullName}</div>
                    <div className="user-email">{user?.email}</div>
                </div>
            </div>

            {/* Navigation */}
            <nav className="sidebar-nav">
                <div className="nav-section">
                    <span className="nav-section-title">Main</span>
                    <NavLink
                        to="/"
                        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                    >
                        <Activity size={20} />
                        <span>Dashboard</span>
                    </NavLink>
                    <NavLink
                        to="/analysis"
                        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                    >
                        <BarChart3 size={20} />
                        <span>Client Analysis</span>
                    </NavLink>
                </div>
            </nav>

            {/* Logout Button */}
            <div className="sidebar-footer">
                <button onClick={handleLogout} className="nav-item nav-item-logout">
                    <LogOut size={20} />
                    <span>Sign Out</span>
                </button>
            </div>
        </aside>
    );
};
