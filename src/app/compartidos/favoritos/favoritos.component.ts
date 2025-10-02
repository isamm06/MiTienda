import { Component, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Producto } from '../../modelos/producto.model';
import { FavoritosService } from '../../servicios/favoritos.service';
import {MatIconModule} from '@angular/material/icon';
import { CarritoService } from '../../servicios/carrito.service';

@Component({
  selector: 'app-favoritos',
  imports: [CommonModule,FormsModule,MatIconModule],
  templateUrl: './favoritos.component.html',
  styleUrl: './favoritos.component.css'
})
export class FavoritosComponent implements OnInit{
  productosFavoritos: { producto: Producto; cantidad: number }[] = [];

  constructor(private favoritosService: FavoritosService, private     carritoService : CarritoService) { }

  ngOnInit(): void {
    this.favoritosService.favoritos$.subscribe((productos) => {
      this.productosFavoritos = productos;
    });
  }

  eliminarFavorito(productoId: number) {
    this.favoritosService.eliminarFavorito(productoId);
  }

  vaciarFavoritos() {
    this.favoritosService.vaciarFavoritos();
  }

 
  agregarAlCarrito(producto: Producto){
    //Llama al metodo del servicio para agregar el producto al carro
    this.carritoService.agregarAlCarrito(producto);
    //Muestra un mensaje de confirmacion al usuario
    alert("Producto agregado al carrito");
  }
}
