import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Filter } from "../randomuserFilter/filter/filter";

@Component({
  selector: 'app-root',
  imports: [Filter],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('liveuser');
}
