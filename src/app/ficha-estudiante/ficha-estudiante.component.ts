import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-ficha-estudiante',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ficha-estudiante.component.html',
  styleUrl: './ficha-estudiante.component.css'
})
export class FichaEstudianteComponent {
  // Variables para Two-Way Binding
  nombre = '';
  codigo: number | null = null;
  programa = '';
  semestre = 1;
  correo = '';
  tieneBeca = false;
  colorFavorito = '#ffffff';

  // Signals para estado reactivo
  contadorGuardados = signal(0);
  estadoMensaje = signal('Sin guardar');

  // Interpolation combinada
  obtenerSaludo(): string {
    if (!this.nombre) return 'Esperando datos...';
    const programaTexto = this.programa ? ` de ${this.programa}` : '';
    return `Hola, ${this.nombre}, estudiante${programaTexto} — Unipaz`;
  }

  // Validación de correo (Bonus)
  correoValido(): boolean {
    return this.correo.toLowerCase().endsWith('@unipaz.edu.co');
  }

  // Event Binding: Guardar
  guardar(): void {
    if (this.nombre && this.correo) {
      this.contadorGuardados.update(v => v + 1);
      this.estadoMensaje.set('Guardado ✓');
      console.log('Datos capturados:', {
        nombre: this.nombre,
        codigo: this.codigo,
        programa: this.programa,
        semestre: this.semestre,
        correo: this.correo,
        tieneBeca: this.tieneBeca,
        colorFavorito: this.colorFavorito
      });
      
      // Reset del mensaje después de 3 segundos
      setTimeout(() => this.estadoMensaje.set('Listo para nuevos cambios'), 3000);
    }
  }

  // Event Binding: Limpiar
  limpiar(): void {
    this.nombre = '';
    this.codigo = null;
    this.programa = '';
    this.semestre = 1;
    this.correo = '';
    this.tieneBeca = false;
    this.colorFavorito = '#ffffff';
    this.estadoMensaje.set('Campos reiniciados');
  }
}
