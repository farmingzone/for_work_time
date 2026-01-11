import React from 'react';
import { useStore } from '../store/useStore';

const Dashboard: React.FC = () => {
    const { tasks, logs, updateTask } = useStore();

    const todayTasks = tasks.filter(t => t.status !== 'done').slice(0, 5);
    const recentLogs = logs.slice(0, 10);

    return (
        <div>
            <h1 style={{ marginBottom: '2rem' }}>Today's Focus</h1>

            <div className="dashboard-grid">
                <section>
                    <div className="card">
                        <h3 style={{ marginTop: 0 }}>Active Tasks</h3>
                        {todayTasks.length === 0 ? (
                            <p style={{ color: 'var(--text-dim)' }}>No active tasks. Time to add something new!</p>
                        ) : (
                            todayTasks.map(task => (
                                <div key={task.id} className="task-item">
                                    <div style={{ flex: 1 }}>
                                        <div style={{ fontWeight: 'bold' }}>{task.title}</div>
                                        <div style={{ fontSize: '0.85rem', color: 'var(--text-dim)' }}>
                                            Priority: {task.priority} | Due: {task.due_date || 'No date'}
                                        </div>
                                    </div>
                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                        {task.status === 'todo' && (
                                            <button onClick={() => updateTask(task.id, { status: 'doing' })}>Start</button>
                                        )}
                                        {task.status === 'doing' && (
                                            <button style={{ background: 'var(--success)' }} onClick={() => updateTask(task.id, { status: 'done', completed_at: new Date().toISOString() })}>Complete</button>
                                        )}
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </section>

                <section>
                    <div className="card">
                        <h3 style={{ marginTop: 0 }}>Recent Activity</h3>
                        <div style={{ fontSize: '0.9rem' }}>
                            {recentLogs.map(log => (
                                <div key={log.id} style={{ marginBottom: '0.75rem', borderLeft: '2px solid var(--primary)', paddingLeft: '0.75rem' }}>
                                    <div style={{ color: 'var(--text-dim)', fontSize: '0.75rem' }}>
                                        {new Date(log.created_at).toLocaleTimeString()}
                                    </div>
                                    <div>{log.target_type.toUpperCase()} - {log.action}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default Dashboard;
