import { Component, signal } from '@angular/core';
// import { RouterOutlet } from '@angular/router';
import {Todo} from "./todo/todo"
import {Login} from "./login/login"

@Component({
  selector: 'app-root',
  imports: [Todo, Login],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('todo-app');
}
