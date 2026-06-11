export interface Todo {
  id: string;
  text: string;
  completed: string;
  createdAt: number;
}

export type TodoFilter = 'all' | 'active' | 'completed';