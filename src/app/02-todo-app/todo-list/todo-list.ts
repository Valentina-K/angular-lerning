import { Component, signal } from '@angular/core';
import { Todo } from '../todo/todo';

@Component({
  selector: 'app-todo-list',
  imports: [Todo],
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.css',
})
export class TodoList {

}
