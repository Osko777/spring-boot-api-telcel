import { Routes } from '@angular/router';
import { ListarClientesComponent } from './components/listar-clientes/listar-clientes.component';
import { AgregarClientesComponent } from './components/agregar-clientes/agregar-clientes.component';
import { EditarClientesComponent } from './components/editar-clientes/editar-clientes.component';
import { LoginComponent } from './components/login/login.component';  

export const routes: Routes = [
    {path:'', component: LoginComponent},                        // 👈 login es la raíz
    {path:'listar', component: ListarClientesComponent},         // 👈 listar ya no es la raíz
    {path:'agregar', component: AgregarClientesComponent},
    {path:'editar/:id', component: EditarClientesComponent},
    {path:'**', redirectTo:'', pathMatch:'full'}
];