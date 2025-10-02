
import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import {MatBadgeModule} from '@angular/material/badge';
import { CarritoService } from '../../servicios/carrito.service';
import { Producto } from '../../modelos/producto.model';
import { FavoritosService } from '../../servicios/favoritos.service';
import { totalmem } from 'node:os';

@Component({
  selector: 'app-navbar',
  imports: [CommonModule,RouterModule,MatIconModule,MatBadgeModule, MatButtonModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent implements OnInit{
//Variable que almacena la cantidad total de productos en el carrito
cantidadProductos: number=0;
cantidadFav: number=0;
//Constructor donde inyectamos el servicio del carrito
constructor(private carritoService : CarritoService, private favoritosService : FavoritosService){}

//Metodo que se ejecuta al inicializar el componente
ngOnInit(): void {
  //nos suscribimos al observable del carrito para actualizar la cantidad total de productos

  this.carritoService.carrito$.subscribe ({
    next:(productos)=>{
      this.cantidadProductos = productos.reduce((total,item) => total + item.cantidad, 0)
    }});

  this.favoritosService.favoritos$.subscribe({
    next:(favoritos)=>{
      this.cantidadFav= favoritos.reduce((total,item)=> total + item.cantidad, 0)
    }
  })

    error: (err:any)=>{
      console.error(`error al obtener carrito`,err);
      this.cantidadProductos = 0;
    };

}
  OnCarritoClick(){
  console.log("Carrito clicked"); //muestra  un mensaje en la consola como respuesta al click
}
}
