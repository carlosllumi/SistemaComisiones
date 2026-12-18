
import { Routes } from '@angular/router';

import { Dashboard } from './pages/dashboard/dashboard';
import { Vendedores } from './pages/vendedores/vendedores';
import { Ventas } from './pages/ventas/ventas';
import { Reglas } from './pages/reglas/reglas';
import { Comisiones } from './pages/comisiones/comisiones';

export const routes: Routes = [
  {
    path: '',
    component: Dashboard
  },
  {
    path: 'vendedores',
    component: Vendedores
  },
  {
    path: 'ventas',
    component: Ventas
  },
  {
    path: 'reglas',
    component: Reglas
  },
  {
    path: 'comisiones',
    component: Comisiones
  },
  {
    path: '**',
    redirectTo: ''
  }
];
