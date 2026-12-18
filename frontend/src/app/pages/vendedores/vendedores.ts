
import {
  Component,
  OnInit,
  inject,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  VendedorService,
  Vendedor,
  CrearVendedor
} from '../../core/services/vendedor';

@Component({
  selector: 'app-vendedores',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './vendedores.html',
  styleUrl: './vendedores.scss'
})
export class Vendedores implements OnInit {

  // Servicios
  private vendedorService = inject(VendedorService);
  private cdr = inject(ChangeDetectorRef);

  // Información de vendedores
  vendedores: Vendedor[] = [];

  // Estados del componente
  cargando = false;
  guardando = false;
  mostrarFormulario = false;

  // Mensajes
  mensaje = '';
  tipoMensaje: 'success' | 'error' = 'success';

  // Formulario
  nuevoVendedor: CrearVendedor = {
    nombres: '',
    apellidos: '',
    correo: ''
  };

  // Inicialización
  ngOnInit(): void {
    this.listarVendedores();
  }

  // =====================================
  // LISTAR VENDEDORES
  // =====================================

  listarVendedores(): void {

    this.cargando = true;
    this.mensaje = '';

    this.vendedorService.listar().subscribe({

      next: (respuesta) => {

        console.log('Respuesta del backend:', respuesta);

        this.vendedores = Array.isArray(respuesta)
          ? respuesta
          : respuesta?.vendedores ?? [];

        this.cargando = false;

        console.log(
          'Cantidad de vendedores:',
          this.vendedores.length
        );

        this.cdr.detectChanges();

      },

      error: (error) => {

        console.error(
          'Error al consultar vendedores:',
          error
        );

        this.vendedores = [];
        this.cargando = false;

        this.mostrarMensaje(
          error.error?.mensaje ||
          'No se pudieron consultar los vendedores.',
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

    this.nuevoVendedor = {
      nombres: '',
      apellidos: '',
      correo: ''
    };

    this.mostrarFormulario = true;
    this.mensaje = '';

  }

  // =====================================
  // CERRAR FORMULARIO
  // =====================================

  cerrarFormulario(): void {

    this.mostrarFormulario = false;

    this.nuevoVendedor = {
      nombres: '',
      apellidos: '',
      correo: ''
    };

  }

  // =====================================
  // REGISTRAR VENDEDOR
  // =====================================

  registrarVendedor(): void {

    const datos: CrearVendedor = {
      nombres: this.nuevoVendedor.nombres.trim(),
      apellidos: this.nuevoVendedor.apellidos.trim(),
      correo: this.nuevoVendedor.correo.trim()
    };

    // Validación de campos
    if (
      !datos.nombres ||
      !datos.apellidos ||
      !datos.correo
    ) {

      this.mostrarMensaje(
        'Completa todos los campos.',
        'error'
      );

      return;

    }

    // Validación de correo
    const expresionCorreo =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!expresionCorreo.test(datos.correo)) {

      this.mostrarMensaje(
        'Ingresa un correo electrónico válido.',
        'error'
      );

      return;

    }

    this.guardando = true;
    this.mensaje = '';

    this.vendedorService.crear(datos).subscribe({

      next: (respuesta) => {

        this.guardando = false;
        this.mostrarFormulario = false;

        this.mostrarMensaje(
          respuesta?.mensaje ||
          'Vendedor registrado correctamente.',
          'success'
        );

        // Actualizar listado automáticamente
        this.listarVendedores();

        this.cdr.detectChanges();

      },

      error: (error) => {

        console.error(
          'Error al registrar vendedor:',
          error
        );

        this.guardando = false;

        this.mostrarMensaje(
          error.error?.mensaje ||
          'No se pudo registrar el vendedor.',
          'error'
        );

        this.cdr.detectChanges();

      }

    });

  }

  // =====================================
  // MOSTRAR MENSAJES
  // =====================================

  private mostrarMensaje(
    texto: string,
    tipo: 'success' | 'error'
  ): void {

    this.mensaje = texto;
    this.tipoMensaje = tipo;

  }

}
