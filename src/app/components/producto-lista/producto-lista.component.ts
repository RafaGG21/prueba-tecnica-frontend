import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductosService } from '../../services/productos.service';
import { ProductoDTO } from '../../interfaces/ProductoDTO';

@Component({
  selector: 'app-producto-lista',
  standalone: true,
  imports: [CommonModule, RouterLink], // Necesarios para *ngFor y enlaces de ruta
  templateUrl: './producto-lista.component.html',
  styleUrl: './producto-lista.component.css'
})
export class ProductoListaComponent implements OnInit {
  
  productos: ProductoDTO[] = [];

  constructor(private service: ProductosService) {}

  ngOnInit(): void {
    this.cargarProductos();
  }

  cargarProductos(): void {
    this.service.listarProductos().subscribe({
      next: (data) => {
        this.productos = data;
      },
      error: (err) => {
        console.error('Error al cargar los productos:', err);
      }
    });
  }

  eliminar(id: number): void {
    if (confirm('¿Estás seguro de que deseas eliminar este producto?')) {
      this.service.eliminarProducto(id).subscribe({
        next: () => {
          // Actualizamos la lista local filtrando el ID eliminado
          this.productos = this.productos.filter(p => p.id !== id);
        },
        error: (err) => {
          alert('No se pudo eliminar el producto.');
          console.error(err);
        }
      });
    }
  }
}