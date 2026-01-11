import { create } from 'zustand';
import { Task, Event, ActivityLog } from '../types';
import { initDb } from '../services/db';

interface AppState {
    tasks: Task[];
    events: Event[];
    logs: ActivityLog[];
    isLoading: boolean;

    // Actions
    fetchData: () => Promise<void>;
    addTask: (task: Omit<Task, 'id' | 'created_at' | 'updated_at'>) => Promise<void>;
    updateTask: (id: string, updates: Partial<Task>) => Promise<void>;
    deleteTask: (id: string) => Promise<void>;
    addEvent: (event: Omit<Event, 'id'>) => Promise<void>;
    addLog: (log: Omit<ActivityLog, 'id' | 'created_at'>) => Promise<void>;
}

export const useStore = create<AppState>((set, get) => ({
    tasks: [],
    events: [],
    logs: [],
    isLoading: true,

    fetchData: async () => {
        const db = await initDb();
        const tasks = await db.select<Task[]>("SELECT * FROM tasks ORDER BY created_at DESC");
        const events = await db.select<Event[]>("SELECT * FROM events ORDER BY start_at ASC");
        const logs = await db.select<ActivityLog[]>("SELECT * FROM activity_logs ORDER BY created_at DESC LIMIT 50");
        set({ tasks, events, logs, isLoading: false });
    },

    addTask: async (taskData) => {
        const db = await initDb();
        const id = crypto.randomUUID();
        const now = new Date().toISOString();

        await db.execute(
            "INSERT INTO tasks (id, title, description, status, priority, due_date, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
            [id, taskData.title, taskData.description, taskData.status, taskData.priority, taskData.due_date, now, now]
        );

        await get().addLog({ target_type: 'task', target_id: id, action: 'CREATED' });
        await get().fetchData();
    },

    updateTask: async (id, updates) => {
        const db = await initDb();
        const now = new Date().toISOString();

        const sets = Object.keys(updates).map(k => `${k} = ?`).join(', ');
        const values = Object.values(updates);

        await db.execute(
            `UPDATE tasks SET ${sets}, updated_at = ? WHERE id = ?`,
            [...values, now, id]
        );

        if (updates.status) {
            await get().addLog({ target_type: 'task', target_id: id, action: `STATUS_CHANGED_TO_${updates.status}` });
        }

        await get().fetchData();
    },

    deleteTask: async (id) => {
        const db = await initDb();
        await db.execute("DELETE FROM tasks WHERE id = ?", [id]);
        await get().fetchData();
    },

    addEvent: async (eventData) => {
        const db = await initDb();
        const id = crypto.randomUUID();
        await db.execute(
            "INSERT INTO events (id, title, start_at, end_at, location, description) VALUES (?, ?, ?, ?, ?, ?)",
            [id, eventData.title, eventData.start_at, eventData.end_at, eventData.location, eventData.description]
        );
        await get().addLog({ target_type: 'event', target_id: id, action: 'CREATED' });
        await get().fetchData();
    },

    addLog: async (logData) => {
        const db = await initDb();
        const id = crypto.randomUUID();
        const now = new Date().toISOString();
        await db.execute(
            "INSERT INTO activity_logs (id, target_type, target_id, action, created_at) VALUES (?, ?, ?, ?, ?)",
            [id, logData.target_type, logData.target_id, logData.action, now]
        );
    }
}));
