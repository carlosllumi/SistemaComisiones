
import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface DetalleVentaComision {
  idVenta: number;
  fechaVenta: string;
  monto: number;
  porcentajeAplicado: number;
  regla: string;
  comision: number;
}

export interface ComisionVendedor {
  idVendedor: number;
  vendedor: string;
  cantidadVentas: number;
  totalVentas: number;
  totalComision: number;
  detalleVentas: DetalleVentaComision[];
}

export interface ResumenComisiones {
  fechaInicio: string;
  fechaFin: string;
  cantidadVendedores: number;
  cantidadVentas: number;
  totalVentas: number;
  totalComisiones: number;
  vendedores: ComisionVendedor[];
}

@Injectable({
  providedIn: 'root'
})
export class ComisionService {

  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:3000/api/comisiones';

  consultar(
    fechaInicio: string,
    fechaFin: string
  ): Observable<ResumenComisiones> {

    const params = new HttpParams()
      .set('fechaInicio', fechaInicio)
      .set('fechaFin', fechaFin);

    return this.http.get<ResumenComisiones>(
      this.apiUrl,
      { params }
    );
  }
}
