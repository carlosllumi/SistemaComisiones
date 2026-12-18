
import {
  Component,
  OnInit,
  inject,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  ComisionService,
  ResumenComisiones,
  ComisionVendedor
} from '../../core/services/comision';

@Component({
  selector: 'app-comisiones',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './comisiones.html',
  styleUrl: './comisiones.scss'
})
export class Comisiones implements OnInit {

  private comisionService = inject(ComisionService);
  private cdr = inject(ChangeDetectorRef);

  fechaInicio = '';
  fechaFin = '';

  resumen: ResumenComisiones | null = null;

  cargando = false;
  mensajeError = '';

  vendedorSeleccionado: number | null = null;

  ngOnInit(): void {

    const hoy = new Date();

    this.fechaInicio = this.formatearFecha(
      new Date(hoy.getFullYear(), hoy.getMonth(), 1)
    );

    this.fechaFin = this.formatearFecha(hoy);

    this.consultarComisiones();

  }

  // =====================================
  // FORMATEAR FECHA LOCAL
  // =====================================

  private formatearFecha(fecha: Date): string {

    const anio = fecha.getFullYear();
    const mes = String(fecha.getMonth() + 1).padStart(2, '0');
    const dia = String(fecha.getDate()).padStart(2, '0');

    return `${anio}-${mes}-${dia}`;

  }

  // =====================================
  // CONSULTAR COMISIONES
  // =====================================

  consultarComisiones(): void {

    this.mensajeError = '';
    this.resumen = null;
    this.vendedorSeleccionado = null;

    if (!this.fechaInicio || !this.fechaFin) {

      this.mensajeError =
        'Debes seleccionar ambas fechas.';

      return;

    }

    if (this.fechaInicio > this.fechaFin) {

      this.mensajeError =
        'La fecha inicial no puede ser posterior a la fecha final.';

      return;

    }

    this.cargando = true;

    this.comisionService.consultar(
      this.fechaInicio,
      this.fechaFin
    ).subscribe({

      next: (respuesta) => {

        this.resumen = respuesta;
        this.cargando = false;

        console.log(
          'Resumen de comisiones:',
          this.resumen
        );

        this.cdr.detectChanges();

      },

      error: (error) => {

        console.error(
          'Error al consultar comisiones:',
          error
        );

        this.cargando = false;

        this.mensajeError =
          error.error?.mensaje ||
          'No se pudieron consultar las comisiones. Verifica que el servidor esté funcionando.';

        this.cdr.detectChanges();

      }

    });

  }

  // =====================================
  // DETALLE POR VENDEDOR
  // =====================================

  verDetalle(idVendedor: number): void {

    if (this.vendedorSeleccionado === idVendedor) {

      this.vendedorSeleccionado = null;

    } else {

      this.vendedorSeleccionado = idVendedor;

    }

  }

  // =====================================
  // ESTADO DEL DETALLE
  // =====================================

  detalleVisible(idVendedor: number): boolean {

    return this.vendedorSeleccionado === idVendedor;

  }

  // =====================================
  // TOTAL DE VENTAS
  // =====================================

  get cantidadVentas(): number {

    return this.resumen?.cantidadVentas ?? 0;

  }

  // =====================================
  // TOTAL DE VENDEDORES
  // =====================================

  get cantidadVendedores(): number {

    return this.resumen?.cantidadVendedores ?? 0;

  }

  // =====================================
  // TOTAL VENDIDO
  // =====================================

  get totalVentas(): number {

    return this.resumen?.totalVentas ?? 0;

  }

  // =====================================
  // TOTAL COMISIONES
  // =====================================

  get totalComisiones(): number {

    return this.resumen?.totalComisiones ?? 0;

  }

  // =====================================
  // FORMATO DE MONEDA
  // =====================================

  formatearMoneda(valor: number): string {

    return Number(valor).toLocaleString('es-EC', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });

  }

  // =====================================
  // EXPORTAR A CSV
  // =====================================

  exportarCSV(): void {

    if (!this.resumen || this.resumen.vendedores.length === 0) {
      return;
    }

    const filas: string[][] = [
      [
        'ID Vendedor',
        'Vendedor',
        'Cantidad de ventas',
        'Total vendido',
        'Total comision'
      ]
    ];

    for (const vendedor of this.resumen.vendedores) {

      filas.push([
        String(vendedor.idVendedor),
        vendedor.vendedor,
        String(vendedor.cantidadVentas),
        String(vendedor.totalVentas),
        String(vendedor.totalComision)
      ]);

    }

    const contenido = filas
      .map(fila =>
        fila.map(valor =>
          `"${valor.replace(/"/g, '""')}"`
        ).join(';')
      )
      .join('\r\n');

    const archivo = new Blob(
      ['\uFEFF' + contenido],
      { type: 'text/csv;charset=utf-8;' }
    );

    const url = URL.createObjectURL(archivo);

    const enlace = document.createElement('a');

    enlace.href = url;
    enlace.download =
      `Comisiones_${this.fechaInicio}_${this.fechaFin}.csv`;

    enlace.click();

    URL.revokeObjectURL(url);

  }

}
