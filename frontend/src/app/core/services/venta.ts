
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Venta {
  idVenta: number;
  idVendedor: number;
  idRegla: number;
  fechaVenta: string;
  monto: number;
  porcentajeAplicado: number;

  vendedor?: {
    idVendedor: number;
    nombres: string;
    apellidos: string;
  };

  regla?: {
    idRegla: number;
    nombre: string;
    porcentaje: number;
  };
}

export interface CrearVenta {
  idVendedor: number;
  fechaVenta: string;
  monto: number;
}

export interface RespuestaCrearVenta {
  mensaje: string;
  venta: Venta;
  reglaAplicada: string;
  porcentaje: number;
  comision: number;
}

@Injectable({
  providedIn: 'root'
})
export class VentaService {

  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:3000/api/ventas';

  listar(): Observable<Venta[]> {
    return this.http.get<Venta[]>(this.apiUrl);
  }

  crear(datos: CrearVenta): Observable<RespuestaCrearVenta> {
    return this.http.post<RespuestaCrearVenta>(
      this.apiUrl,
      datos
    );
  }
}
