import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, FormsModule } from '@angular/forms';

import { ChangeDetectionStrategy } from '@angular/core';
import {MatSelectModule} from '@angular/material/select';
import {MatFormFieldModule} from '@angular/material/form-field';

@Component({
  selector: 'app-contactos',
  imports: [MatFormFieldModule, MatSelectModule, FormsModule, ReactiveFormsModule,CommonModule],
  templateUrl: './contactos.component.html',
  styleUrl: './contactos.component.css'
})
export class ContactosComponent {

  formularioContacto!: FormGroup;

  constructor(private fb: FormBuilder){};

  ngOnInit(): void {
    
    this.formularioContacto = this.fb.group({
      nombre: ["",Validators.required],
      telefono :["",Validators.required],
      correo: ["", [Validators.required, Validators.email]],
      motivo: ["",Validators.required]
    })
  }

}
