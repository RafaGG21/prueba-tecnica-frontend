import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductosService } from '../../services/productos.service';
import { ProductoDTO } from '../../interfaces/ProductoDTO';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-producto-form',
  standalone: true,
  imports: [ FormsModule ],
  templateUrl: './producto-form.component.html',
  styleUrl: './producto-form.component.css'
})
export class ProductoFormComponent implements OnInit {
  
  producto: ProductoDTO = { descripcion: '', precio: 0, stock: 0 };
  isEdit: boolean = false;

  constructor(
    private service: ProductosService,
    public router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];
    if (id) {
      this.isEdit = true;
      this.service.obtenerProducto(id).subscribe(data => this.producto = data);
    }
  }

  guardar(): void {
    if (this.isEdit) {
      this.service.actualizarProducto(this.producto.id!, this.producto)
        .subscribe(() => this.router.navigate(['/']));
    } else {
      this.service.guardarProducto(this.producto)
        .subscribe(() => this.router.navigate(['/']));
    }
  }
}
