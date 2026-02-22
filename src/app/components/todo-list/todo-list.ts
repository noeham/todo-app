import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TodoService, Todo, FilterType, PriorityFilter } from '../../services/todo';

@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './todo-list.html',
  styleUrls: ['./todo-list.css'],
})
export class TodoListComponent implements OnInit {
  todos: Todo[] = [];
  newTitle: string = '';
  newPriority: 'low' | 'medium' | 'high' = 'medium';
  filter: FilterType = 'all';
  priorityFilter: PriorityFilter = 'all';
  editingId: number | null = null;
  editingTitle: string = '';

  constructor(private todoService: TodoService) {}

  ngOnInit(): void {
    this.todos = this.todoService.getTodos();
  }

  addTodo(): void {
    if (!this.newTitle.trim()) return;
    this.todoService.addTodo(this.newTitle.trim(), this.newPriority);
    this.todos = this.todoService.getTodos();
    this.newTitle = '';
  }

  toggle(id: number): void {
    this.todoService.toggleTodo(id);
    this.todos = this.todoService.getTodos();
  }

  delete(id: number): void {
    this.todoService.deleteTodo(id);
    this.todos = this.todoService.getTodos();
  }

  startEdit(todo: Todo): void {
    this.editingId = todo.id;
    this.editingTitle = todo.title;
  }

  saveEdit(id: number): void {
    if (this.editingTitle.trim()) {
      this.todoService.editTodo(id, this.editingTitle.trim());
      this.todos = this.todoService.getTodos();
    }
    this.editingId = null;
  }

  clearCompleted(): void {
    this.todoService.clearCompleted();
    this.todos = this.todoService.getTodos();
  }

  get filteredTodos(): Todo[] {
    return this.todos.filter((t) => {
      const statusMatch =
        this.filter === 'all' ? true : this.filter === 'active' ? !t.completed : t.completed;
      const priorityMatch =
        this.priorityFilter === 'all' ? true : t.priority === this.priorityFilter;
      return statusMatch && priorityMatch;
    });
  }

  get activeCount(): number {
    return this.todos.filter((t) => !t.completed).length;
  }

  get completedCount(): number {
    return this.todos.filter((t) => t.completed).length;
  }

  setFilter(f: FilterType): void {
    this.filter = f;
  }
  setPriorityFilter(p: PriorityFilter): void {
    this.priorityFilter = p;
  }

  onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Enter') this.addTodo();
  }

  changePriority(id: number, priority: 'low' | 'medium' | 'high'): void {
    this.todoService.changePriority(id, priority);
    this.todos = this.todoService.getTodos();
  }

  onEditKeydown(event: KeyboardEvent, id: number): void {
    if (event.key === 'Enter') this.saveEdit(id);
    if (event.key === 'Escape') this.editingId = null;
  }
}
