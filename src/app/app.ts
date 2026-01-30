import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Day1 } from './components/day1/day1';
import { Header } from './components/shared/header/header';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Header],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('daily-topics');
}
