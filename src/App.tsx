import React, { useEffect, useState } from 'react';
import { useStore } from './store/useStore';
import Dashboard from './views/Dashboard';
import TaskList from './views/TaskList';
import EventList from './views/EventList';

const App: React.FC = () => {
    const { fetchData, isLoading } = useStore();
    const [currentView, setCurrentView] = useState<'dashboard' | 'tasks' | 'events'>('dashboard');

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    if (isLoading) return <div style={{ color: 'white', padding: '2rem' }}>Loading Workspace...</div>;

    return (
        <div className="layout">
            <aside className="sidebar">
                <h2 style={{ marginBottom: '2rem', padding: '0 1rem' }}>WorkManager</h2>
                <nav>
                    <div
                        className={`nav-item ${currentView === 'dashboard' ? 'active' : ''}`}
                        onClick={() => setCurrentView('dashboard')}
                    >
                        Dashboard
                    </div>
                    <div
                        className={`nav-item ${currentView === 'tasks' ? 'active' : ''}`}
                        onClick={() => setCurrentView('tasks')}
                    >
                        All Tasks
                    </div>
                    <div
                        className={`nav-item ${currentView === 'events' ? 'active' : ''}`}
                        onClick={() => setCurrentView('events')}
                    >
                        Events (Meetings)
                    </div>
                </nav>
            </aside>

            <main className="content">
                {currentView === 'dashboard' && <Dashboard />}
                {currentView === 'tasks' && <TaskList />}
                {currentView === 'events' && <EventList />}
            </main>
        </div>
    );
};

export default App;
