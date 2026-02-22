import { Injectable } from '@angular/core';

export interface Todo {
  id: number;
  title: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  createdAt: Date;
}

export type FilterType = 'all' | 'active' | 'completed';
export type PriorityFilter = 'all' | 'low' | 'medium' | 'high';

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  private storageKey = 'noe-todos';

  getTodos(): Todo[] {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }

  saveTodos(todos: Todo[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(todos));
  }

  addTodo(title: string, priority: 'low' | 'medium' | 'high'): Todo {
    const todos = this.getTodos();
    const newTodo: Todo = {
      id: Date.now(),
      title,
      completed: false,
      priority,
      createdAt: new Date(),
    };
    todos.push(newTodo);
    this.saveTodos(todos);
    return newTodo;
  }

  toggleTodo(id: number): void {
    const todos = this.getTodos();
    const todo = todos.find((t) => t.id === id);
    if (todo) {
      todo.completed = !todo.completed;
      this.saveTodos(todos);
    }
  }

  deleteTodo(id: number): void {
    const todos = this.getTodos().filter((t) => t.id !== id);
    this.saveTodos(todos);
  }

  editTodo(id: number, title: string): void {
    const todos = this.getTodos();
    const todo = todos.find((t) => t.id === id);
    if (todo) {
      todo.title = title;
      this.saveTodos(todos);
    }
  }

  changePriority(id: number, priority: 'low' | 'medium' | 'high'): void {
    const todos = this.getTodos();
    const todo = todos.find((t) => t.id === id);
    if (todo) {
      todo.priority = priority;
      this.saveTodos(todos);
    }
  }

  clearCompleted(): void {
    const todos = this.getTodos().filter((t) => !t.completed);
    this.saveTodos(todos);
  }
}
