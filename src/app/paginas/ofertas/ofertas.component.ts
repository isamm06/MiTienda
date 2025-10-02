import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Producto } from '../../modelos/producto.model';
import {MatIconModule} from '@angular/material/icon';
@Component({
  selector: 'app-ofertas',
  imports: [MatIconModule,CommonModule],
  templateUrl: './ofertas.component.html',
  styleUrl: './ofertas.component.css'
})
export class OfertasComponent {
  Productos: Producto[] = [
    {
      id:1,
      nombre:"Evatest",
      foto1:"",
      foto2:"",
      descripcion: "Farmaceutico",
      precio: 6500,
      disponibilidad:true
    },
    {
      id:2,
      nombre:"Pañales",
      foto1:"",
      foto2:"",
      descripcion: "Higiene",
      precio: 19500,
      disponibilidad:true
    }
  ]
}
