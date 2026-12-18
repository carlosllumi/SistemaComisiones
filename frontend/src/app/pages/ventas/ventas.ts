
import {
  Component,
  OnInit,
  inject,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  VentaService,
  Venta,
  CrearVenta
} from '../../core/services/venta';

import {
  VendedorService,
  Vendedor
} from '../../core/services/vendedor';

@Component({
  selector: 'app-ventas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ventas.html',
  styleUrl: './ventas.scss'
})
export class Ventas implements OnInit {

  private ventaService = inject(VentaService);
  private vendedorService = inject(VendedorService);
  private cdr = inject(ChangeDetectorRef);

  ventas: Venta[] = [];
  vendedores: Vendedor[] = [];

  cargando = false;
  cargandoVendedores = false;
  guardando = false;
  mostrarFormulario = false;

  mensaje = '';
  tipoMensaje: 'success' | 'error' = 'success';

  resultadoVenta: {
    regla: string;
    porcentaje: number;
    comision: number;
  } | null = null;

  nuevaVenta: CrearVenta = {
    idVendedor: 0,
    fechaVenta: this.obtenerFechaActual(),
    monto: 0
  };

  ngOnInit(): void {
    this.cargarDatos();
  }

  // =====================================
  // CARGAR DATOS
  // =====================================

  cargarDatos(): void {
    this.listarVendedores();
    this.listarVentas();
  }

  // =====================================
  // CONSULTAR VENDEDORES
  // =====================================

  listarVendedores(): void {

    this.cargandoVendedores = true;

    this.vendedorService.listar().subscribe({

      next: (respuesta) => {

        this.vendedores = Array.isArray(respuesta)
          ? respuesta
          : respuesta?.vendedores ?? [];

        this.cargandoVendedores = false;

        console.log('Vendedores cargados:', this.vendedores);

        this.cdr.detectChanges();

      },

      error: (error) => {

        console.error('Error al cargar vendedores:', error);

        this.cargandoVendedores = false;

        this.mostrarMensaje(
          'No se pudieron cargar los vendedores.',
          'error'
        );

        this.cdr.detectChanges();

      }

    });

  }

  // =====================================
  // CONSULTAR VENTAS
  // =====================================

  listarVentas(): void {

    this.cargando = true;
    this.mensaje = '';

    this.ventaService.listar().subscribe({

      next: (respuesta) => {

        console.log('Respuesta de ventas:', respuesta);

        this.ventas = Array.isArray(respuesta)
          ? respuesta
          : [];

        this.cargando = false;

        console.log('Ventas cargadas:', this.ventas.length);

        this.cdr.detectChanges();

      },

      error: (error) => {

        console.error('Error al consultar ventas:', error);

        this.ventas = [];
        this.cargando = false;

        this.mostrarMensaje(
          error.error?.mensaje ||
          'No se pudieron consultar las ventas.',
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

    this.nuevaVenta = {
      idVendedor: 0,
      fechaVenta: this.obtenerFechaActual(),
      monto: 0
    };

    this.resultadoVenta = null;
    this.mensaje = '';
    this.mostrarFormulario = true;

    if (this.vendedores.length === 0) {
      this.listarVendedores();
    }

  }

  // =====================================
  // CERRAR FORMULARIO
  // =====================================

  cerrarFormulario(): void {

    this.mostrarFormulario = false;

    this.nuevaVenta = {
      idVendedor: 0,
      fechaVenta: this.obtenerFechaActual(),
      monto: 0
    };

  }

  // =====================================
  // REGISTRAR VENTA
  // =====================================

  registrarVenta(): void {

    const datos: CrearVenta = {
      idVendedor: Number(this.nuevaVenta.idVendedor),
      fechaVenta: this.nuevaVenta.fechaVenta,
      monto: Number(this.nuevaVenta.monto)
    };

    if (!datos.idVendedor || datos.idVendedor <= 0) {
      this.mostrarMensaje('Selecciona un vendedor.', 'error');
      return;
    }

    if (!datos.fechaVenta) {
      this.mostrarMensaje('Selecciona la fecha de venta.', 'error');
      return;
    }

    if (!Number.isFinite(datos.monto) || datos.monto <= 0) {
      this.mostrarMensaje('Ingresa un monto válido.', 'error');
      return;
    }

    this.guardando = true;
    this.mensaje = '';
    this.resultadoVenta = null;

    this.ventaService.crear(datos).subscribe({

      next: (respuesta) => {

        this.guardando = false;

        this.resultadoVenta = {
          regla: respuesta.reglaAplicada,
          porcentaje: Number(respuesta.porcentaje),
          comision: Number(respuesta.comision)
        };

        this.mostrarMensaje(
          respuesta.mensaje ||
          'Venta registrada correctamente.',
          'success'
        );

        this.listarVentas();

        this.nuevaVenta = {
          idVendedor: 0,
          fechaVenta: this.obtenerFechaActual(),
          monto: 0
        };

        this.cdr.detectChanges();

      },

      error: (error) => {

        console.error('Error al registrar venta:', error);

        this.guardando = false;

        this.mostrarMensaje(
          error.error?.mensaje ||
          'No se pudo registrar la venta.',
          'error'
        );

        this.cdr.detectChanges();

      }

    });

  }

  // =====================================
  // INDICADORES
  // =====================================

  get montoAcumulado(): number {

    return this.ventas.reduce(
      (total, venta) => total + Number(venta.monto),
      0
    );

  }

  get comisionAcumulada(): number {

    return this.ventas.reduce(
      (total, venta) => total + this.calcularComision(venta),
      0
    );

  }

  calcularComision(venta: Venta): number {

    return Number((
      Number(venta.monto) *
      Number(venta.porcentajeAplicado) / 100
    ).toFixed(2));

  }

  // =====================================
  // FECHA ACTUAL
  // =====================================

  private obtenerFechaActual(): string {

    const fecha = new Date();

    const anio = fecha.getFullYear();
    const mes = String(fecha.getMonth() + 1).padStart(2, '0');
    const dia = String(fecha.getDate()).padStart(2, '0');

    return `${anio}-${mes}-${dia}`;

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
