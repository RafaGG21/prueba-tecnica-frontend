import { Component, OnInit } from '@angular/core';
import { ProductoDTO } from '../../interfaces/ProductoDTO';
import { ActivatedRoute } from '@angular/router';
import { ProductosService } from '../../services/productos.service';
import { CommonModule, CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-producto-detalle',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './producto-detalle.component.html',
  styleUrl: './producto-detalle.component.css'
})
export class ProductoDetalleComponent implements OnInit {
  producto?: ProductoDTO;

  constructor(
    private route: ActivatedRoute,
    private service: ProductosService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.service.obtenerProducto(id).subscribe(data => {
        this.producto = data;
      });
    }
  }
}