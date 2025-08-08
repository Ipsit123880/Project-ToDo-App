import { Component } from '@angular/core';
import {MatCardModule} from '@angular/material/card'

@Component({
  selector: 'app-todo',
  imports: [MatCardModule],
  templateUrl: './todo.html',
  styleUrl: './todo.css'
})
export class Todo {

}
