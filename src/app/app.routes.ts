import { Routes } from '@angular/router';

import { comPrototipador } from './prototipador/rotas';

/**
 * Rotas das telas do protótipo. Cada tela nova entra aqui.
 * Exemplo:
 *   { path: 'filial', loadComponent: () => import('./telas/filial/filial-lista.component').then((m) => m.FilialListaComponent) },
 */
export const rotasDasTelas: Routes = [
  { path: '', redirectTo: 'service-order', pathMatch: 'full' },
  {
    path: 'service-order',
    loadComponent: () =>
      import('./telas/service-order/lista/service-order-list/service-order-list.component').then(
        (m) => m.ServiceOrderListComponent,
      ),
  },
  {
    path: 'service-order/register',
    loadComponent: () =>
      import('./telas/service-order/create/service-order-create/service-order-create.component').then(
        (m) => m.ServiceOrderCreateComponent,
      ),
  },
  {
    path: 'service-order/:id/home',
    loadComponent: () =>
      import('./telas/service-order/home/service-order-home/service-order-home.component').then(
        (m) => m.ServiceOrderHomeComponent,
      ),
  },
];

export const routes: Routes = comPrototipador(rotasDasTelas);
