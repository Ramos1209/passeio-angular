import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http'
import { Categoria } from './categoria';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CategoriaService {

  constructor(private http: HttpClient) { }

  salvar(categoria: Categoria): Observable<Categoria> {
    return this.http.post<Categoria>('http://127.0.0.1:3000/categorias', categoria);
  }

  obterTodos(): Observable<Categoria[]> {
    return this.http.get<Categoria[]>('http://localhost:3000/categorias')
  }

}
