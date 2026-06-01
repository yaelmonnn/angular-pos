import { Component, OnInit, signal, inject } from '@angular/core';
import { ProductoService } from '../../services/producto';
import { ProductoResponse } from '../../models/producto-response';

@Component({
  selector: 'app-ver-productos',
  imports: [],
  templateUrl: './ver-productos.html',
  styleUrl: './ver-productos.css',
})
export class VerProductosComponent implements OnInit {

  private productoService = inject(ProductoService);

  productos = signal<ProductoResponse[]>([]);
  cargando = signal(true);  // ← inicia en true
  error = signal('');       // ← opcional pero recomendado

  ngOnInit(): void {
    this.productoService.getProductos().subscribe({
      next: (data) => {
        this.productos.set(data);
        this.cargando.set(false);  // ← apaga el loader
      },
      error: () => {
        this.error.set('Error al cargar los productos.');
        this.cargando.set(false);  // ← apaga el loader también en error
      }
    });
  }
}
