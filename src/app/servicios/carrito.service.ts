import { Injectable } from '@angular/core';
//este maneja y emite cambios en los datos de manera reactiva en cualquier archivo
import { BehaviorSubject } from 'rxjs';
import { Producto } from '../modelos/producto.model';
@Injectable({
  providedIn: 'root'
})
export class CarritoService {
  private carritoSubject = new BehaviorSubject<{ producto: Producto; cantidad: number }[]>([]);

  carrito$ = this.carritoSubject.asObservable();

  agregarAlCarrito(producto: Producto) {
    const productos = this.carritoSubject.getValue();

    const encontrado = productos.find(p => p.producto.id === producto.id);

    if (encontrado) {
      encontrado.cantidad++;
    }
    else {
      this.carritoSubject.next([...productos,{producto, cantidad: 1}])
    }
  }

  eliminarDelCarrito(productoId: number){
    const productos = this.carritoSubject.getValue().filter(p=> p.producto.id !== productoId);

    this.carritoSubject.next(productos);
  } 

  realizarCompra(){
    alert ('Compra realizada exitosamente');
    this.vaciarCarrito();
  }

  vaciarCarrito(){
    this.carritoSubject.next([]);
  }

  actualizarCantidad(productoID:number, nuevaCantidad:number){
    //Recorremos el carrito y actualizamos la cantidad del priducto con el ID dado
    
    const productos = this.carritoSubject.getValue().map(item=>{
      if(item.producto.id === productoID){
        //Retornamos una copia del producto con la nueva cantidad 
        return {... item,cantidad: nuevaCantidad};
      }
      return item;
    })
    
    //emite el nuevo estado del carrito;
    this.carritoSubject.next(productos);
  }

  //Método para obtener los productos del carrito como arreglo
  obtenerProductos(): {producto:Producto; cantidad:number }[] {
    return this.carritoSubject.getValue();
  }
  
  //Método para calcular el total a pagar (Precio * cantidad de cada producto)
  obtenerTotal():number{
    const productos = this.carritoSubject.getValue();
    
    //Usamos rediuce para simar los subtotales de cada producto.
    return productos.reduce((total,item)=>total + item.producto.precio * item.cantidad, 0);
  }
constructor() { }
}