import { Component } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-registro',
  imports: [FormsModule, ReactiveFormsModule,CommonModule],
  templateUrl: './registro.component.html',
  styleUrl: './registro.component.css'
})
export class RegistroComponent {

  formularioRegistro!: FormGroup;

  constructor(private fb: FormBuilder){};

  ngOnInit(): void {
    this.formularioRegistro = this.fb.group({
      correo: ["", [Validators.required, Validators.email]],
      telefono :["",Validators.required],
      nombre: ["",Validators.required],
      password: ["",Validators.required],
      password2: ["",Validators.required]
    })
  }
}
                       