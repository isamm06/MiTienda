import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CarritoService } from '../../servicios/carrito.service';
import { Producto } from '../../modelos/producto.model';
import { Router } from '@angular/router';


@Component({
  selector: 'app-carrito',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './carrito.component.html',
  styleUrl: './carrito.component.css'
})
export class CarritoComponent implements OnInit{
  productosEnCarrito: { producto: Producto; cantidad: number }[] = [];

  constructor(private carritoService: CarritoService, private router: Router) {}

  ngOnInit(): void {
    this.carritoService.carrito$.subscribe((productos) => {
      this.productosEnCarrito = productos;
    });
  }

  agregarCantidad(index: number) {
       //Se obtiene el item (producto con cantidad) del carrito segun el índice recibido. 
       const item = this.productosEnCarrito[index];
          //Llama al servicio del carrito para actualizar la cantidad d3el producto,
   //sumando 1 a la cantidad.
    this.carritoService.actualizarCantidad(item.producto.id, item.cantidad + 1);
  }

  quitarCantidad(index: number) {
        //SE obtiene lel item (producto con cantidad) del carrito segùn el índice recibido.
        const item = this.productosEnCarrito[index];
    
        //Se verifica que la cantidad actual sea mayor a 1 parqa evitar 
        //cantidades menores o iguales a 0.
        if(item.cantidad > 1 ){
          //Llama al servicio del carrito para actualizar la cantidad del producto,
          //  restando 1 a la cantidad actual.
          this.carritoService.actualizarCantidad(item.producto.id, item.cantidad - 1);
        }
  }

  eliminarProducto(productoId: number) {
    this.carritoService.eliminarDelCarrito(productoId);
  }

  vaciarCarrito() {
    this.carritoService.vaciarCarrito();
  }

  irAformularioCompra(){
    //Redirige al usuario a la ruta '/compra', donde se encuentra el fornmulario para finalizar la compra.
    this.router.navigate(['/compras']);
  };

  //Calcula el total del carrito de compras
  calcularTotal():number{
    //Recorre el arreglo de productos en el carrito y suma el resultado de (precio * cantidad) de cada item
    return this.productosEnCarrito.reduce((total, item)=>{
      return total + item.producto.precio *item.cantidad;
    },0) //El acumulador 'total' comienza en 0.
  }
}
