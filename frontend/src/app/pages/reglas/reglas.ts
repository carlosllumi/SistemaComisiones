
import {
  Component,
  OnInit,
  inject,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  ReglaService,
  Regla,
  CrearRegla
} from '../../core/services/regla';

@Component({
  selector: 'app-reglas',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './reglas.html',
  styleUrl: './reglas.scss'
})
export class Reglas implements OnInit {

  private reglaService = inject(ReglaService);
  private cdr = inject(ChangeDetectorRef);

  reglas: Regla[] = [];

  cargando = false;
  guardando = false;
  mostrarFormulario = false;

  mensaje = '';
  tipoMensaje: 'success' | 'error' = 'success';

  nuevaRegla: CrearRegla = {
    nombre: '',
    montoMinimo: 0,
    montoMaximo: null,
    porcentaje: 0
  };

  ngOnInit(): void {
    this.listarReglas();
  }

  // =====================================
  // LISTAR REGLAS
  // =====================================

  listarReglas(): void {

    this.cargando = true;

    this.reglaService.listar().subscribe({

      next: (respuesta) => {

        this.reglas = Array.isArray(respuesta)
          ? respuesta
          : [];

        this.cargando = false;

        console.log('Reglas cargadas:', this.reglas);

        this.cdr.detectChanges();

      },

      error: (error) => {

        console.error('Error al consultar reglas:', error);

        this.cargando = false;

        this.mostrarMensaje(
          error.error?.mensaje ||
          'No se pudieron consultar las reglas.',
          'error'
        );

        this.cdr.detectChanges();

      }

    });

  }

  // =====================================
  // ABRIR FORMULARIO
  // =====================================

  abrirFormulario(): void {

    this.nuevaRegla = {
      nombre: '',
      montoMinimo: 0,
      montoMaximo: null,
      porcentaje: 0
    };

    this.mensaje = '';
    this.mostrarFormulario = true;

  }

  // =====================================
  // CERRAR FORMULARIO
  // =====================================

  cerrarFormulario(): void {

    this.mostrarFormulario = false;

    this.nuevaRegla = {
      nombre: '',
      montoMinimo: 0,
      montoMaximo: null,
      porcentaje: 0
    };

  }

  // =====================================
  // REGISTRAR REGLA
  // =====================================

  registrarRegla(): void {

    const datos: CrearRegla = {
      nombre: this.nuevaRegla.nombre.trim(),
      montoMinimo: Number(this.nuevaRegla.montoMinimo),
      montoMaximo:
        this.nuevaRegla.montoMaximo === null ||
        this.nuevaRegla.montoMaximo === undefined
          ? null
          : Number(this.nuevaRegla.montoMaximo),
      porcentaje: Number(this.nuevaRegla.porcentaje)
    };

    if (!datos.nombre) {
      this.mostrarMensaje(
        'Ingresa el nombre de la regla.',
        'error'
      );
      return;
    }

    if (
      !Number.isFinite(datos.montoMinimo) ||
      datos.montoMinimo < 0
    ) {
      this.mostrarMensaje(
        'El monto mínimo debe ser válido.',
        'error'
      );
      return;
    }

    if (
      datos.montoMaximo !== null &&
      (
        !Number.isFinite(datos.montoMaximo) ||
        datos.montoMaximo <= datos.montoMinimo
      )
    ) {
      this.mostrarMensaje(
        'El monto máximo debe ser mayor al mínimo.',
        'error'
      );
      return;
    }

    if (
      !Number.isFinite(datos.porcentaje) ||
      datos.porcentaje < 0 ||
      datos.porcentaje > 100
    ) {
      this.mostrarMensaje(
        'El porcentaje debe estar entre 0 y 100.',
        'error'
      );
      return;
    }

    this.guardando = true;
    this.mensaje = '';

    this.reglaService.crear(datos).subscribe({

      next: (respuesta) => {

        this.guardando = false;

        this.mostrarMensaje(
          respuesta.mensaje ||
          'Regla creada correctamente.',
          'success'
        );

        this.listarReglas();

        this.nuevaRegla = {
          nombre: '',
          montoMinimo: 0,
          montoMaximo: null,
          porcentaje: 0
        };

        this.cdr.detectChanges();

      },

      error: (error) => {

        console.error('Error al crear regla:', error);

        this.guardando = false;

        this.mostrarMensaje(
          error.error?.mensaje ||
          'No se pudo registrar la regla.',
          'error'
        );

        this.cdr.detectChanges();

      }

    });

  }

  // =====================================
  // FORMATO DE RANGO
  // =====================================

  obtenerRango(regla: Regla): string {

    const minimo = Number(regla.montoMinimo)
      .toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      });

    if (regla.montoMaximo === null) {
      return `Desde $${minimo} en adelante`;
    }

    const maximo = Number(regla.montoMaximo)
      .toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      });

    return `$${minimo} hasta menos de $${maximo}`;

  }

  // =====================================
  // INDICADORES
  // =====================================

  get totalReglas(): number {
    return this.reglas.length;
  }

  get reglasActivas(): number {
    return this.reglas.filter(regla => regla.estado).length;
  }

  get reglasInactivas(): number {
    return this.reglas.filter(regla => !regla.estado).length;
  }

  // =====================================
  // MENSAJES
  // =====================================

  private mostrarMensaje(
    texto: string,
    tipo: 'success' | 'error'
  ): void {

    this.mensaje = texto;
    this.tipoMensaje = tipo;

  }

}
