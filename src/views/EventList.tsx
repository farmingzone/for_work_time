import React, { useState } from 'react';
import { useStore } from '../store/useStore';

const EventList: React.FC = () => {
    const { events, addEvent } = useStore();
    const [newTitle, setNewTitle] = useState('');

    const handleAdd = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newTitle.trim()) return;
        await addEvent({
            title: newTitle,
            start_at: new Date().toISOString(),
            end_at: new Date().toISOString(),
            location: '',
            description: ''
        });
        setNewTitle('');
    };

    return (
        <div>
            <h1 style={{ marginBottom: '2rem' }}>Events & Meetings</h1>

            <form onSubmit={handleAdd} style={{ marginBottom: '2rem', display: 'flex', gap: '1rem' }}>
                <input
                    type="text"
                    placeholder="New event title..."
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    style={{ flex: 1, padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--surface)', color: 'white' }}
                />
                <button type="submit">Add Event</button>
            </form>

            <div className="grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1rem' }}>
                {events.map(event => (
                    <div key={event.id} className="card">
                        <h3 style={{ margin: '0 0 0.5rem 0' }}>{event.title}</h3>
                        <div style={{ fontSize: '0.85rem', color: 'var(--text-dim)' }}>
                            {new Date(event.start_at).toLocaleString()}
                        </div>
                    </div>
                ))}
                {events.length === 0 && <p style={{ color: 'var(--text-dim)' }}>No events scheduled.</p>}
            </div>
        </div>
    );
};

export default EventList;
