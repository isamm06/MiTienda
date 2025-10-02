import { Component, OnInit } from '@angular/core';
import { CarritoService } from '../../servicios/carrito.service';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import jsPDF from 'jspdf'
@Component({
  selector: 'app-compras',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './compras.component.html',
  styleUrl: './compras.component.css'
})
export class ComprasComponent {
//Delaracion del formulario reactivo para la compra
formularioCompra!: FormGroup;
//VARIABLE para almacenar el total de la compra (subtotal + envio)
total!:number;
//costo fijo 
envio = 1500;
//indicador para saber si la factura ya fue generada
facturaGenerada = false;
//objeto que contiene la informafcion de la factura generada
factura: any;
//
mostrarModal = false;

pdfSrc: SafeResourceUrl | undefined;

constructor(
  private fb: FormBuilder,
  private carritoService: CarritoService,
  private sanitizer: DomSanitizer
){}
ngOnInit(): void {
  this.formularioCompra = this.fb.group({
    nombre: ["",Validators.required],
    direccion: ["", Validators.required],
    correo: ["", [Validators.required, Validators.email]],
    telefono :["",Validators.required],
    codigoPostal : ["", Validators.required],
    ciudad: ["", Validators.required],
    provincia: ["",Validators.required],
    metodoPago : ["tarjeta",Validators.required]
  })
}

calcularTotal():number{
  const subtotal = this.carritoService.obtenerTotal();
  this.total = subtotal + this.envio;
  return this.total
}

emitirFactura() :void{
  const datosCliente = this.formularioCompra.value;
  const productos = this.carritoService.obtenerProductos();
  const totalFinal = this.calcularTotal();

  this.factura = {
    cliente : datosCliente,
    productos: productos,
    envio : this.envio,
    total: totalFinal,
    fecha : new Date()
  };
  
  this.facturaGenerada = true;
}

finalizarCompra():void{
  if(this.formularioCompra.valid){
    this.emitirFactura();
    this.generarPDFmodal();
  } else{
    this.formularioCompra.markAllAsTouched();
  }
}

generarPDFmodal():void{
  if(!this.factura) return;

  const doc = new jsPDF();

  doc.setFontSize(18);
  doc.text("Factura de compra", 14, 20);

  doc.setFontSize(12);
  doc.text(`Fecha: ${this.factura.fecha.toString()}`,14, 30 );

  doc.text(`cliente:`,14,40);
  const c = this.factura.cliente;
  doc.text(`Nombre: ${c.nombre}`,20,50);
  doc.text(`Direccion: ${c.direccion}`,20,60);
  doc.text(`Correo: ${c.correo}`,20,70);
  doc.text(`Telefono: ${c.telefono}`,20,80);
  doc.text(`Ciudad: ${c.ciudad}`,20,90);
  doc.text(`Provincia ${c.provincia}`,20,100);
  doc.text(`Codigo Postal: ${c.codigoPostal}`, 20,110);
  
  let y = 120;
  doc.text(`Productos:`,14,y);

  this.factura.productos.forEach((item: any, index: number)=> {y+=10;
    doc.text(
      `${index +1}. ${item.producto.nombre} - Cantidad: ${item.cantidad} - Precio: $${item.producto.precio.toFixed(2)} - Subtotal
      $${(item.producto.precio * item.cantidad).toFixed(2)}`,20,y)
  });

  y += 10;
    doc.text(`Costo de Envío: $${this.factura.envio.toFixed(2)}`,14,y);
    y += 10;
    doc.text(`Total a pagar: $${this.factura.total.toFixed(2)}`,14,y);

    //Convierte el PDF y genera una URL segura para Angular
    const pdfBlob= doc.output('blob');
    this.pdfSrc= this.sanitizer.bypassSecurityTrustResourceUrl(URL.createObjectURL(pdfBlob));

    //Abre el modal que contiene el PDf
    this.mostrarModal = true;

  }

  cerrarModal():void{
    this.mostrarModal = false;
    if(this.pdfSrc){
      //Se revoca la URL para liberar recursos
      URL.revokeObjectURL((this.pdfSrc as any).changingThisBreaksApplicationSecurity);
      this.pdfSrc = undefined;
    }
  }

  imprimirPDF():void{
    const iframe: HTMLIFrameElement | null= document.getElementById(`pdfFrame`) as HTMLIFrameElement;
      // verifica que el iframe exista y que tenga un objeto contentWindow valido
    if (iframe && iframe.contentWindow){
      //Le da foco al contenido del iframe para asegurarse que la ventana correcta esta activa para imprimir
      iframe.contentWindow.focus();
      //llama al metodo print() de la ventana del iframe para abrir la ventana de impresion del navegador 
      iframe.contentWindow.print();
    }
  }

}
