import { Component } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators }  from '@angular/forms';
import { inject } from '@angular/core';
import { ProductoService } from '../../services/producto';
import { ProductoRequest } from '../../models/producto-request';

@Component({
  selector: 'app-producto',
  imports: [ReactiveFormsModule],
  templateUrl: './producto.html',
  styleUrl: './producto.css',
})

export class ProductoComponent {

  private fb = inject(FormBuilder);

  private productoService = inject(ProductoService);

  productoForm = this.fb.group({
    nombre: ['', Validators.required],
    categoria: ['', Validators.required],
    cantidad: [0, [Validators.required, Validators.min(0)]],
    precio: [0, [Validators.required, Validators.min(0)]],
    estado: [true]
  });

  onSubmit(): void {

    if(this.productoForm.invalid) {
      this.productoForm.markAllAsTouched();
      return;
    }

    const request: ProductoRequest = {
      nombre: this.productoForm.get('nombre')!.value!,
      categoria: this.productoForm.get('categoria')!.value!,
      cantidad: this.productoForm.get('cantidad')!.value!,
      precio: this.productoForm.get('precio')!.value!,
      estado: this.productoForm.get('estado')!.value!
    };

    this.productoService.createProducto(request).subscribe({
      next: (response) => {
        console.log('Producto creado:', response);
        this.productoForm.reset();
      },
      error: (error) => {
        console.error('Error al crear el producto:', error);
      }
    });
  }


}
