import { Routes } from '@angular/router';
import { ProductoListaComponent } from './components/producto-lista/producto-lista.component';
import { ProductoFormComponent } from './components/producto-form/producto-form.component';
import { ProductoDetalleComponent } from './components/producto-detalle/producto-detalle.component';

export const routes: Routes = [
  { path: '', component: ProductoListaComponent },
  { path: 'crear', component: ProductoFormComponent },
  { path: 'editar/:id', component: ProductoFormComponent },
  { path: 'detalle/:id', component: ProductoDetalleComponent },
  { path: '**', redirectTo: '' }
];
