import { Routes } from '@angular/router';
import { ProductosComponent } from './paginas/productos/productos.component';
import { ContactosComponent } from './paginas/contactos/contactos.component';
import { InicioComponent } from './paginas/inicio/inicio.component';
import { OfertasComponent } from './paginas/ofertas/ofertas.component';
import path from 'node:path';
import { CarritoComponent } from './compartidos/carrito/carrito.component';
import { FavoritosComponent } from './compartidos/favoritos/favoritos.component';
import { ComprasComponent } from './paginas/compras/compras.component';
import { InicioSesionComponent } from './auth/inicio-sesion/inicio-sesion.component';
import { RegistroComponent } from './auth/registro/registro.component';
export const routes: Routes = [
    {path :"productos", component: ProductosComponent},
    {path :"contactos", component: ContactosComponent},
    {path :"inicio", component : InicioComponent},
    {path :"ofertas", component : OfertasComponent},
    {path: "carrito", component : CarritoComponent},
    {path: "favoritos", component : FavoritosComponent},
    {path: "compras", component : ComprasComponent},
    {path: "inicioSesion", component: InicioSesionComponent},
    {path: "registro", component : RegistroComponent},
    {path : "", redirectTo: "inicio", pathMatch: "full"},
    {path : "**", redirectTo: "inicio"}
];
