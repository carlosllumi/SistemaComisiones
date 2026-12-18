
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Regla {
  idRegla: number;
  nombre: string;
  montoMinimo: number;
  montoMaximo: number | null;
  porcentaje: number;
  estado: boolean;
}

export interface CrearRegla {
  nombre: string;
  montoMinimo: number;
  montoMaximo: number | null;
  porcentaje: number;
}

export interface RespuestaCrearRegla {
  mensaje: string;
  regla: Regla;
}

@Injectable({
  providedIn: 'root'
})
export class ReglaService {

  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:3000/api/reglas';

  listar(): Observable<Regla[]> {
    return this.http.get<Regla[]>(this.apiUrl);
  }

  crear(datos: CrearRegla): Observable<RespuestaCrearRegla> {
    return this.http.post<RespuestaCrearRegla>(
      this.apiUrl,
      datos
    );
  }
}
