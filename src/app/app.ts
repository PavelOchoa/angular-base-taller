import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FichaEstudianteComponent } from './ficha-estudiante/ficha-estudiante.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FichaEstudianteComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Taller Angular 21 - Pavel Ochoa');
}
