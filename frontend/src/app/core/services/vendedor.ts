
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Vendedor {
  idVendedor: number;
  nombres: string;
  apellidos: string;
  correo: string;
  estado: boolean;
}

export interface CrearVendedor {
  nombres: string;
  apellidos: string;
  correo: string;
}

@Injectable({
  providedIn: 'root'
})
export class VendedorService {

  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:3000/api/vendedores';

  // Obtener todos los vendedores
  listar(): Observable<any> {
    return this.http.get<any>(this.apiUrl);
  }

  // Registrar vendedor
  crear(datos: CrearVendedor): Observable<any> {
    return this.http.post<any>(this.apiUrl, datos);
  }

}
