import React, { useState } from 'react';
import { useStore } from '../store/useStore';

const TaskList: React.FC = () => {
    const { tasks, addTask, deleteTask, updateTask } = useStore();
    const [newTaskTitle, setNewTaskTitle] = useState('');
    const [filter, setFilter] = useState<'all' | 'todo' | 'doing' | 'done'>('all');

    const filteredTasks = tasks.filter(t => filter === 'all' || t.status === filter);

    const handleAdd = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newTaskTitle.trim()) return;
        await addTask({
            title: newTaskTitle,
            description: '',
            status: 'todo',
            priority: 'normal',
            due_date: null,
            completed_at: null
        });
        setNewTaskTitle('');
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h1>Task Management</h1>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <select
                        value={filter}
                        onChange={(e) => setFilter(e.target.value as any)}
                        style={{ padding: '0.5rem', borderRadius: '4px', background: 'var(--surface)', color: 'white', border: '1px solid var(--border)' }}
                    >
                        <option value="all">All Status</option>
                        <option value="todo">Todo</option>
                        <option value="doing">Doing</option>
                        <option value="done">Done</option>
                    </select>
                </div>
            </div>

            <form onSubmit={handleAdd} style={{ marginBottom: '2rem', display: 'flex', gap: '1rem' }}>
                <input
                    type="text"
                    placeholder="What needs to be done?"
                    value={newTaskTitle}
                    onChange={(e) => setNewTaskTitle(e.target.value)}
                    style={{ flex: 1, padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--surface)', color: 'white' }}
                />
                <button type="submit">Add Task</button>
            </form>

            <div className="card">
                {filteredTasks.map(task => (
                    <div key={task.id} className="task-item" style={{ opacity: task.status === 'done' ? 0.6 : 1 }}>
                        <div style={{ flex: 1 }}>
                            <span className={`status-badge status-${task.status}`}>{task.status}</span>
                            <span style={{ marginLeft: '1rem', fontWeight: 500 }}>{task.title}</span>
                        </div>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <button style={{ background: 'transparent', border: '1px solid var(--danger)', color: 'var(--danger)' }} onClick={() => deleteTask(task.id)}>Delete</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TaskList;
