import React, { ReactNode } from 'react';
import { Sidebar } from './Sidebar';

interface AppLayoutProps {
    children: ReactNode;
}

const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
    return (
        <div className="app-layout">
            <Sidebar />
            <main className="main-content p-6">
                {children}
            </main>
        </div>
    );
};

export default AppLayout;
