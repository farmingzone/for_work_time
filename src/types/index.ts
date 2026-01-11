export interface Task {
  id: string; // UUID v4
  title: string;
  description: string;
  status: 'todo' | 'doing' | 'blocked' | 'done';
  priority: 'low' | 'normal' | 'high';
  due_date: string | null; // ISO string
  created_at: string;
  updated_at: string;
  completed_at: string | null;
}

export interface Event {
  id: string;
  title: string;
  start_at: string;
  end_at: string;
  location: string;
  description: string;
}

export interface Tag {
  id: string;
  name: string;
}

export interface ActivityLog {
  id: string;
  target_type: 'task' | 'event';
  target_id: string;
  action: string;
  created_at: string;
}
