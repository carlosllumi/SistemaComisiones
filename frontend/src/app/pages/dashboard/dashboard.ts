
import {
  Component,
  OnInit,
  inject,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import {
  VendedorService,
  Vendedor
} from '../../core/services/vendedor';

import {
  VentaService,
  Venta
} from '../../core/services/venta';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard implements OnInit {

  private vendedorService = inject(VendedorService);
  private ventaService = inject(VentaService);
  private cdr = inject(ChangeDetectorRef);

  // INDICADORES
  totalVendedores = 0;
  totalVentas = 0;
  ventasAcumuladas = 0;
  comisionesGeneradas = 0;

  // ESTADOS
  cargandoVendedores = false;
  cargandoVentas = false;

  errorVendedores = '';
  errorVentas = '';

  ngOnInit(): void {
    this.cargarIndicadores();
  }

  // ACTUALIZAR DASHBOARD
  cargarIndicadores(): void {
    this.cargarVendedores();
    this.cargarVentas();
  }

  // =====================================
  // CONSULTAR VENDEDORES
  // =====================================

  cargarVendedores(): void {

    this.cargandoVendedores = true;
    this.errorVendedores = '';

    this.vendedorService.listar().subscribe({

      next: (respuesta) => {

        const vendedores: Vendedor[] = Array.isArray(respuesta)
          ? respuesta
          : respuesta?.vendedores ?? [];

        this.totalVendedores = vendedores.length;

        this.cargandoVendedores = false;

        this.cdr.detectChanges();

      },

      error: (error) => {

        console.error('Error al cargar vendedores:', error);

        this.cargandoVendedores = false;
        this.errorVendedores = 'No se pudieron cargar los vendedores.';

        this.cdr.detectChanges();

      }

    });

  }

  // =====================================
  // CONSULTAR VENTAS
  // =====================================

  cargarVentas(): void {

    this.cargandoVentas = true;
    this.errorVentas = '';

    this.ventaService.listar().subscribe({

      next: (respuesta) => {

        console.log('Ventas recibidas en Dashboard:', respuesta);

        const ventas: Venta[] = Array.isArray(respuesta)
          ? respuesta
          : [];

        this.totalVentas = ventas.length;

        this.ventasAcumuladas = ventas.reduce(
          (total, venta) => total + Number(venta.monto),
          0
        );

        this.comisionesGeneradas = ventas.reduce(
          (total, venta) => {

            const comision =
              Number(venta.monto) *
              Number(venta.porcentajeAplicado) / 100;

            return total + comision;

          },
          0
        );

        this.comisionesGeneradas =
          Number(this.comisionesGeneradas.toFixed(2));

        this.ventasAcumuladas =
          Number(this.ventasAcumuladas.toFixed(2));

        this.cargandoVentas = false;

        console.log('Total de ventas:', this.totalVentas);
        console.log('Monto acumulado:', this.ventasAcumuladas);
        console.log('Comisiones:', this.comisionesGeneradas);

        this.cdr.detectChanges();

      },

      error: (error) => {

        console.error('Error al cargar ventas:', error);

        this.cargandoVentas = false;
        this.errorVentas = 'No se pudieron cargar las ventas.';

        this.cdr.detectChanges();

      }

    });

  }

}
