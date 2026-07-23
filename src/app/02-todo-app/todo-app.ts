import { Component } from '@angular/core';
import { TodoList } from './todo-list/todo-list';

@Component({
  selector: 'app-todo-app',
  imports: [TodoList],
  templateUrl: './todo-app.html',
  styleUrl: './todo-app.css',
})
export class TodoApp {

}
