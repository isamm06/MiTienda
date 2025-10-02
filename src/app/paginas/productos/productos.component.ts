import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Producto } from '../../modelos/producto.model';
import {MatIconModule} from '@angular/material/icon';
import { CarritoService } from '../../servicios/carrito.service';
import { FavoritosService } from '../../servicios/favoritos.service';
@Component({
  selector: 'app-productos',
  imports: [CommonModule,MatIconModule],
  templateUrl: './productos.component.html',
  styleUrl: './productos.component.css'
})
export class ProductosComponent {

  Productos: Producto[] = [
    {
      id:1,
    nombre:"Buzo Rayado",
    foto1: "/buzorayado.jpg",
    foto2:"/buzorojoAtras.webp",
    descripcion: "fsd",
    precio: 15000,
    disponibilidad:true
    },
    {
      id:2,
      nombre:"Remera race",
      foto1:"/Remera1Adelante.jpeg",
      foto2:"/Remera1ATras.jpeg",
      descripcion: "jljk",
      precio: 13500,
      disponibilidad:true
    },
    {
      id:3,
      nombre:"Pantalon Star",
      foto1:"/pantalonstarAdelante.jpg",
      foto2:"/pantalonstrasAtras.jpeg",
      descripcion: "Pantalon con estrellitas",
      precio: 10500,
      disponibilidad:true
    },
    {
      id:4,
      nombre:"Vestido",
      foto1:"/vestidoAdelante.jpg",
      foto2:"/vestidoATras.jpeg",
      descripcion: "Vestido negro espalda descubierta",
      precio: 15500,
      disponibilidad:true
    },
    {
      id:5,
      nombre:"Buzo Helluva",
      foto1:"/helluvaAdelante.jpg",
      foto2:"/HelluvaATras.jpeg",
      descripcion: "Buzo Helluva",
      precio: 10500,
      disponibilidad:true
    },
    {
      id:6,
      nombre:"Campera Star",
      foto1:"/camperaStar.jpg",
      foto2:"/camperaStarAtras.jpeg",
      descripcion: "Campera con estrellitas",
      precio: 10500,
      disponibilidad:true
    } 
  ]

  //constructor donde inyectamos el servicio del carrito
  constructor(private carritoService : CarritoService,private favoritosService : FavoritosService ){}
  //metodo para agregar un producto al carrito
  agregarAlCarrito(producto: Producto){
    //Llama al metodo del servicio para agregar el producto al carro
    this.carritoService.agregarAlCarrito(producto);
    //Muestra un mensaje de confirmacion al usuario
    alert("Producto agregado al carrito");
  }
  agregarAFavoritos(producto: Producto){

    this.favoritosService.agregarAFavoritos(producto)

    alert("Producto agregado a favoritos");
  }
}
