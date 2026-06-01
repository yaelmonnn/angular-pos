import { Injectable, inject } from '@angular/core';
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { ProductoRequest } from "../models/producto-request";
import { ProductoResponse } from "../models/producto-response";

@Injectable({
  providedIn: 'root',
})

export class ProductoService {

    private http = inject(HttpClient);

    private apiUrl = 'http://localhost:8080/api/productos';

    getProductos(): Observable<ProductoResponse[]> {
      return this.http.get<ProductoResponse[]>(this.apiUrl);
    }

    createProducto(producto: ProductoRequest): Observable<ProductoResponse> {
      return this.http.post<ProductoResponse>(this.apiUrl, producto);
    }

}
